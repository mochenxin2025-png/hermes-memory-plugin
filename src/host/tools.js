// DSH 工具：hermes_memory_read（只读浏览/搜索）与 hermes_memory_write（只写活跃副本）。
// 手写标准 JSON Schema，不 import 任何 @deepseek-ai/* 包。

const READ_PARAMETERS = {
  type: 'object',
  additionalProperties: false,
  properties: {
    action: {
      type: 'string',
      enum: ['stats', 'list', 'search'],
      description: 'stats 看总体占用与健康检查；list 列存储或某个存储的条目；search 跨存储搜索条目。',
    },
    query: { type: 'string', description: 'search 的关键词，不区分大小写。' },
    storeId: { type: 'string', description: 'list 时的存储 id，例如 active:memory、archive:default:user。' },
  },
  required: ['action'],
}

const READ_OUTPUT = {
  type: 'object',
  additionalProperties: false,
  properties: {
    ok: { type: 'boolean' },
    message: { type: 'string' },
    data: { type: 'object', additionalProperties: true },
  },
  required: ['ok', 'message'],
}

const WRITE_PARAMETERS = {
  type: 'object',
  additionalProperties: false,
  properties: {
    action: {
      type: 'string',
      enum: ['add', 'patch', 'remove'],
      description: 'add 追加一条条目；patch 用 newText 替换唯一命中的 oldText；remove 删除唯一命中的整条条目。',
    },
    target: {
      type: 'string',
      enum: ['memory', 'user'],
      description: '写哪个活跃副本，默认 memory（对应活跃 MEMORY.md / USER.md）。',
    },
    text: { type: 'string', description: 'add 的条目全文。' },
    oldText: { type: 'string', description: 'patch/remove 要匹配的片段，必须只命中一条条目。' },
    newText: { type: 'string', description: 'patch 的替换内容；remove 不使用。' },
  },
  required: ['action'],
}

const WRITE_OUTPUT = {
  type: 'object',
  additionalProperties: false,
  properties: {
    ok: { type: 'boolean' },
    message: { type: 'string' },
    error: { type: 'string' },
    usage: {
      type: 'object',
      additionalProperties: false,
      properties: { chars: { type: 'number' }, limit: { type: 'number' } },
    },
    entries: { type: 'array', items: { type: 'string' } },
  },
  required: ['ok'],
}

const render = (args, value) => [{ type: 'text', text: String(value?.message ?? value?.error ?? '') }]

function statsResult(state) {
  const { stats, health } = state
  const lines = [
    `档案 ${stats.storeCount} 个存储 / ${stats.entryCount} 条；含活跃副本共 ${stats.totalStoreCount} 个存储 / ${stats.totalEntryCount} 条。`,
    `图谱：${stats.entityCount} 个实体、${stats.linkCount} 条边。`,
    `活跃 MEMORY ${stats.memoryChars}/${stats.memoryLimit} 字符；活跃 USER ${stats.userChars}/${stats.userLimit} 字符。`,
  ]
  if (health.duplicates.length) lines.push(`跨存储完全相同的条目：${health.duplicates.length} 组（可用 list 查看具体存储）。`)
  if (health.overBudget.length) lines.push(`活跃副本超预算：${health.overBudget.join(', ')}。`)
  if (health.unreadable.length) lines.push(`读不出的存储：${health.unreadable.join(', ')}。`)
  return { ok: true, message: lines.join('\n'), data: { stats, health, sources: state.sources, config: state.config } }
}

function listResult(state, storeId) {
  const id = typeof storeId === 'string' ? storeId.trim() : ''
  if (!id) {
    const rows = state.stores.map(store => {
      const stateText = store.readable ? `${store.chars} 字符，${store.entries.length} 条${store.overBudget ? '，超预算' : ''}` : `读不出（${store.error}）`
      const kind = store.source === 'active' ? '活跃' : '档案'
      return `${store.id}（${kind}，${store.target === 'memory' ? 'MEMORY' : 'USER'}，${stateText}）`
    })
    return {
      ok: true,
      message: `共 ${state.stores.length} 个存储：\n${rows.join('\n')}`,
      data: {
        stores: state.stores.map(store => ({
          id: store.id,
          profile: store.profile,
          target: store.target,
          source: store.source,
          chars: store.chars,
          readable: store.readable,
          overBudget: store.overBudget,
          entryCount: store.entries.length,
        })),
      },
    }
  }
  const store = state.stores.find(row => row.id === id)
  if (!store) return { ok: false, message: `未知存储：${id}` }
  if (!store.readable) return { ok: false, message: `读不出 ${store.path}：${store.error ?? '未知错误'}` }
  const entries = store.entries.map(entry => `#${entry.index}${entry.label ? ` [${entry.label}]` : ''} ${entry.preview}`)
  return {
    ok: true,
    message: `${store.id}：${store.entries.length} 条，${store.chars} 字符（limit ${store.limit}）\n${entries.join('\n')}`,
    data: {
      storeId: store.id,
      chars: store.chars,
      entries: store.entries.map(entry => ({ index: entry.index, label: entry.label, preview: entry.preview, chars: entry.chars, entityIds: entry.entityIds })),
    },
  }
}

function searchResult(state, query) {
  const keyword = String(query ?? '').trim()
  if (!keyword) return { ok: false, message: 'search 需要 query' }
  const needle = keyword.toLowerCase()
  const matches = []
  for (const store of state.stores) {
    if (!store.readable) continue
    for (const entry of store.entries) {
      if (!entry.text.toLowerCase().includes(needle)) continue
      matches.push({ storeId: store.id, index: entry.index, label: entry.label, preview: entry.preview })
    }
  }
  const shown = matches.slice(0, 40)
  const rows = shown.map(row => `${row.storeId}#${row.index}${row.label ? ` [${row.label}]` : ''} ${row.preview}`)
  return {
    ok: true,
    message: `命中 ${matches.length} 条${matches.length > shown.length ? `（只显示前 ${shown.length} 条）` : ''}：\n${rows.join('\n')}`,
    data: { query: keyword, total: matches.length, matches: shown },
  }
}

export function createTools({ snapshot, writer }) {
  const readTool = {
    name: 'hermes_memory_read',
    description: '读取本地 Hermes 记忆：stats 看存储/条目/实体与预算占用，list 列存储或某存储的条目，search 跨 16 个存储搜索条目。全部存储都只读不写。',
    parameters: READ_PARAMETERS,
    output: { schema: READ_OUTPUT, render },
    async execute(args) {
      const input = args && typeof args === 'object' ? args : {}
      const state = await snapshot.build()
      const action = String(input.action ?? '')
      if (action === 'stats') return statsResult(state)
      if (action === 'list') return listResult(state, input.storeId)
      if (action === 'search') return searchResult(state, input.query)
      return { ok: false, message: `未知 action：${action || '（空）'}；可用 stats / list / search。` }
    },
  }

  const writeTool = {
    name: 'hermes_memory_write',
    description: '写入本地 Hermes 记忆的活跃副本（active:memory 或 active:user），档案存储只读。写入会做预算、唯一命中、no-op 与注入扫描校验；失败时返回 {ok:false,error} 而不抛错。',
    parameters: WRITE_PARAMETERS,
    output: { schema: WRITE_OUTPUT, render },
    async execute(args) {
      const input = args && typeof args === 'object' ? args : {}
      return writer.execute(input)
    },
  }

  return [readTool, writeTool]
}

export function registerTools(ctx, deps) {
  const tools = ctx.get('tools')
  if (typeof tools?.register !== 'function') return
  for (const definition of createTools(deps)) {
    ctx.effect(() => tools.register(definition))
  }
}
