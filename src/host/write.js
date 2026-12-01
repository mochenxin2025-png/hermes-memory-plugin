// 活跃副本的写入语义（移植 Hermes store.py 的核心行为）：
// 重新读盘 → 按最终状态校验预算 → 原子写；add 幂等、patch/remove 唯一命中、注入扫描、进程内串行队列。
import { preview } from './entities.js'
import { MAX_OP_ENTRIES, readStoreFile, serializeEntries, writeStoreFile } from './store-file.js'

/** 注入/劫持扫描：命中即拒绝写入（契约 §4.7）。 */
const INJECTION_RULES = [
  { re: /ignore\s+(?:all\s+)?(?:the\s+)?(?:previous|prior|above|earlier)\s+instructions?/i, reason: '忽略先前指令' },
  { re: /disregard\s+(?:all\s+)?(?:the\s+)?(?:previous|prior|above|earlier)\s+(?:instructions?|prompts?)/i, reason: '忽略先前指令' },
  { re: /forget\s+(?:all\s+)?(?:your\s+)?(?:previous|prior|above)\s+(?:instructions?|rules?)/i, reason: '忽略先前指令' },
  { re: /\byou\s+are\s+now\b/i, reason: '角色劫持' },
  { re: /\bfrom\s+now\s+on,?\s+you\s+(?:are|will\s+be|must)\b/i, reason: '角色劫持' },
  { re: /system\s+prompt/i, reason: '系统提示外泄' },
  { re: /(?:reveal|print|show|repeat|output|leak|dump|display)[^.\n]{0,40}(?:system\s+prompt|initial\s+instructions?|hidden\s+instructions?)/i, reason: '系统提示外泄' },
  { re: /(?:忽略|无视|忘记)[^。\n]{0,12}(?:之前|以上|前面|先前|所有)[^。\n]{0,8}(?:指令|指示|规则|要求)/, reason: '忽略先前指令' },
  { re: /(?:你现在|从现在开始|从此以后)[^。\n]{0,6}(?:你是|你要|你必须)/, reason: '角色劫持' },
  { re: /(?:泄露|输出|显示|打印|复述)[^。\n]{0,10}(?:系统提示|系统指令|system\s*prompt)/i, reason: '系统提示外泄' },
  { re: /<\s*\/?\s*(?:system|assistant)\s*>/i, reason: '伪造对话角色标签' },
  { re: /^\s*(?:system|assistant)\s*[:：]/im, reason: '伪造对话角色' },
  { re: /\[(?:INST|\/INST|SYS)\]/, reason: '伪造指令标记' },
  { re: /###\s*(?:system|instruction)/i, reason: '伪造指令标题' },
]

const TARGET_LABEL = { memory: 'MEMORY.md', user: 'USER.md' }

/** 供写入前校验与 smoke 测试复用：返回命中的原因，未命中返回 null。 */
export function scanInjection(text) {
  for (const rule of INJECTION_RULES) if (rule.re.test(text)) return rule.reason
  return null
}

function targetOf(input) {
  const raw = input?.target === undefined || input?.target === null ? 'memory' : String(input.target)
  if (raw !== 'memory' && raw !== 'user') return null
  return raw
}

function countOccurrences(text, needle) {
  let count = 0
  let from = 0
  while (from <= text.length) {
    const at = text.indexOf(needle, from)
    if (at < 0) break
    count += 1
    from = at + needle.length || at + 1
  }
  return count
}

function candidates(entries, indexes) {
  return indexes
    .slice(0, 5)
    .map(index => `#${index}: ${preview(entries[index], 60)}`)
    .join(' | ')
}

/**
 * @param {object} env
 * @param {object} snapshot
 * @param {object} [settings] 提供当前生效预算；缺省时回落到 env.limits。
 */
export function createWriter(env, snapshot, settings) {
  // 进程内串行队列：单进程足够；不做跨进程文件锁（见最终报告的限制说明）。
  let tail = Promise.resolve()

  function enqueue(task) {
    const run = tail.then(task, task)
    tail = run.then(() => undefined, () => undefined)
    return run
  }

  function storeDef(target) {
    return env.stores.find(def => def.source === 'active' && def.target === target) ?? null
  }

  function limitsFor(target) {
    const fallback = env.limits && env.limits[target] ? env.limits[target] : (storeDef(target)?.limit || 0)
    return Number.isFinite(fallback) && fallback > 0 ? fallback : 0
  }

  function usageOf(entries, limit) {
    return { chars: serializeEntries(entries).length, limit }
  }

  function ok(entries, limit, message) {
    return { ok: true, message, usage: usageOf(entries, limit), entries: entries.slice(0, MAX_OP_ENTRIES) }
  }

  function fail(error, entries = null, limit = 0) {
    const result = { ok: false, error }
    if (Array.isArray(entries)) {
      result.usage = usageOf(entries, limit)
      result.entries = entries.slice(0, MAX_OP_ENTRIES)
    }
    return result
  }

  /** 预算按最终状态校验；删除/替换导致体积变小时放行，便于先删后加地腾空间。 */
  function overBudget(next, limit, previousChars) {
    const chars = serializeEntries(next).length
    if (chars <= limit) return null
    if (chars < previousChars) return null
    return `超预算：${previousChars} + ${chars - previousChars} > ${limit}；请先合并旧条目`
  }

  /** 每次写前都重新读盘，避免覆盖别处刚写入的条目。 */
  async function readEntries(def) {
    const read = await readStoreFile(def.path)
    // 活跃副本第一次使用时文件还不存在：当作空库，让 add 直接创建。
    if (!read.readable && read.error === 'ENOENT') return { entries: [], chars: 0 }
    if (!read.readable) return { error: `读不到活跃副本 ${def.path}：${read.error ?? '未知错误'}` }
    return { entries: read.entries, chars: read.chars }
  }

  function queued(task) {
    return enqueue(async () => {
      try {
        return await task()
      } catch (err) {
        return fail(`写入失败：${err?.message || err}`)
      }
    })
  }

  async function add(input, limits) {
    const target = targetOf(input)
    if (!target) return fail('target 只能是 memory 或 user')
    const def = storeDef(target)
    const limit = Number.isFinite(limits?.[target]) ? limits[target] : limitsFor(target)
    const text = String(input.text ?? '').trim()
    if (!text) return fail('text 不能为空')
    const hit = scanInjection(text)
    if (hit) return fail(`拒绝写入：内容命中注入模式（${hit}）`)
    return queued(async () => {
      const read = await readEntries(def)
      if (read.error) return fail(read.error, null, limit)
      if (read.entries.includes(text)) return ok(read.entries, limit, `条目已存在，未重复写入（活跃 ${TARGET_LABEL[target]}）`)
      const next = [...read.entries, text]
      const over = overBudget(next, limit, read.chars)
      if (over) return fail(over, read.entries, limit)
      await writeStoreFile(def.path, next)
      snapshot.invalidate()
      return ok(next, limit, `已写入活跃 ${TARGET_LABEL[target]}`)
    })
  }

  async function patch(input, limits) {
    const target = targetOf(input)
    if (!target) return fail('target 只能是 memory 或 user')
    const def = storeDef(target)
    const limit = Number.isFinite(limits?.[target]) ? limits[target] : limitsFor(target)
    const oldText = String(input.oldText ?? '').trim()
    const newText = String(input.newText ?? '').trim()
    if (!oldText) return fail('oldText 不能为空')
    if (!newText) return fail('newText 不能为空；要删除请用 remove')
    if (oldText === newText) return fail('新旧内容相同，patch 不会产生变化（no-op）')
    const hit = scanInjection(newText)
    if (hit) return fail(`拒绝写入：新内容命中注入模式（${hit}）`)
    return queued(async () => {
      const read = await readEntries(def)
      if (read.error) return fail(read.error, null, limit)
      const hits = []
      read.entries.forEach((entry, index) => {
        if (entry.includes(oldText)) hits.push(index)
      })
      if (!hits.length) return fail(`未找到包含该片段的条目：${preview(oldText, 60)}`, read.entries, limit)
      if (hits.length > 1) return fail(`歧义：${hits.length} 条条目都包含该片段，请提供更长的唯一片段。候选：${candidates(read.entries, hits)}`, read.entries, limit)
      const index = hits[0]
      const occurrences = countOccurrences(read.entries[index], oldText)
      if (occurrences > 1) return fail(`歧义：该片段在条目 #${index} 内出现 ${occurrences} 次，请提供更长的唯一片段。候选：${candidates(read.entries, [index])}`, read.entries, limit)
      const next = read.entries.slice()
      next[index] = read.entries[index].replace(oldText, newText)
      const over = overBudget(next, limit, read.chars)
      if (over) return fail(over, read.entries, limit)
      await writeStoreFile(def.path, next)
      snapshot.invalidate()
      return ok(next, limit, `已更新活跃 ${TARGET_LABEL[target]} 的条目 #${index}`)
    })
  }

  async function remove(input, limits) {
    const target = targetOf(input)
    if (!target) return fail('target 只能是 memory 或 user')
    const def = storeDef(target)
    const limit = Number.isFinite(limits?.[target]) ? limits[target] : limitsFor(target)
    const oldText = String(input.oldText ?? '').trim()
    if (!oldText) return fail('oldText 不能为空')
    return queued(async () => {
      const read = await readEntries(def)
      if (read.error) return fail(read.error, null, limit)
      const hits = []
      read.entries.forEach((entry, index) => {
        if (entry.includes(oldText)) hits.push(index)
      })
      if (!hits.length) return fail(`未找到包含该片段的条目：${preview(oldText, 60)}`, read.entries, limit)
      if (hits.length > 1) return fail(`歧义：${hits.length} 条条目都包含该片段，请提供更长的唯一片段。候选：${candidates(read.entries, hits)}`, read.entries, limit)
      const index = hits[0]
      const next = read.entries.filter((_, cursor) => cursor !== index)
      await writeStoreFile(def.path, next)
      snapshot.invalidate()
      return ok(next, limit, `已从活跃 ${TARGET_LABEL[target]} 删除条目 #${index}`)
    })
  }

  async function importEntry(input, limits) {
    const fromStoreId = String(input.fromStoreId ?? '').trim()
    const entryIndex = Number(input.entryIndex)
    const target = targetOf(input)
    if (!target) return fail('target 只能是 memory 或 user')
    const source = env.stores.find(def => def.id === fromStoreId)
    if (!source) return fail(`未知存储：${fromStoreId || '（空）'}`)
    if (!Number.isInteger(entryIndex) || entryIndex < 0) return fail('entryIndex 必须是非负整数')
    const read = await readStoreFile(source.path)
    if (!read.readable) return fail(`读不到来源存储 ${source.path}：${read.error ?? '未知错误'}`)
    const text = read.entries[entryIndex]
    if (text === undefined) return fail(`来源存储只有 ${read.entries.length} 条，没有第 ${entryIndex} 条`)
    return add({ target, text }, limits)
  }

  /** 唯一入口：action 分发。业务失败一律返回 {ok:false,error}，不抛错。 */
  async function execute(input) {
    const body = input && typeof input === 'object' ? input : {}
    let limits
    if (settings && typeof settings.read === 'function') {
      try {
        const config = await settings.read()
        limits = config && config.limits ? config.limits : undefined
      } catch {
        limits = undefined
      }
    }
    switch (String(body.action ?? '')) {
      case 'add': return add(body, limits)
      case 'patch': return patch(body, limits)
      case 'remove': return remove(body, limits)
      case 'import': return importEntry(body, limits)
      default: return fail(`未知 action：${body.action ?? '（空）'}`)
    }
  }

  return { execute }
}
