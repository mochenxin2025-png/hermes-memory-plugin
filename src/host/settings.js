// 插件设置持久化：<DSH_HOME>/plugins/dsh-hermes-memory/state.json，原子写，损坏回落默认值。
// 设置里可以保存本机路径、预算与项目词典；这些是本机配置，不会被打包进插件。
import { randomBytes } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { basename, dirname, join } from 'node:path'
import { LIMITS, clampLimit } from './paths.js'

/** 默认值：开启注入、默认不勾选档案、预算用 Hermes 上限、不假设本机路径与项目名。 */
function defaults() {
  return {
    injectEnabled: true,
    archiveInjectedStoreIds: [],
    limits: { memory: LIMITS.memory, user: LIMITS.user },
    archiveRoot: '',
    activeDir: '',
    projects: '',
  }
}

function sanitizeIds(list) {
  const ids = list.filter(item => typeof item === 'string' && item.trim()).map(item => item.trim())
  return [...new Set(ids)].slice(0, 40)
}

function sanitizePath(value) {
  if (typeof value !== 'string') return ''
  const text = value.trim()
  if (!text || text.includes('\u0000')) return ''
  return text.slice(0, 4096)
}

function sanitizeProjects(value) {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, 20000)
}

function sanitizeLimits(raw, fallback) {
  const source = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}
  return {
    memory: clampLimit('memory', source.memory !== undefined ? source.memory : fallback.memory),
    user: clampLimit('user', source.user !== undefined ? source.user : fallback.user),
  }
}

/** 把读到的任意 JSON 归一成合法设置；损坏/缺字段都用默认值兜底。 */
export function normalizeConfig(raw) {
  const source = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}
  const limits = sanitizeLimits(source.limits, { memory: LIMITS.memory, user: LIMITS.user })
  return {
    injectEnabled: source.injectEnabled !== false,
    archiveInjectedStoreIds: Array.isArray(source.archiveInjectedStoreIds) ? sanitizeIds(source.archiveInjectedStoreIds) : [],
    limits,
    archiveRoot: sanitizePath(source.archiveRoot),
    activeDir: sanitizePath(source.activeDir),
    projects: sanitizeProjects(source.projects),
  }
}

function parse(raw) {
  try {
    return normalizeConfig(JSON.parse(raw))
  } catch {
    return null
  }
}

export function createSettings(env) {
  let cache = null
  let cacheAt = 0

  async function writeState(config) {
    const dir = dirname(env.statePath)
    await mkdir(dir, { recursive: true })
    const tmp = join(dir, `.${basename(env.statePath)}.${process.pid}.${randomBytes(4).toString('hex')}.tmp`)
    await writeFile(tmp, `${JSON.stringify(config, null, 2)}\n`, 'utf8')
    try {
      await rename(tmp, env.statePath)
    } catch (err) {
      await unlink(tmp).catch(() => {})
      throw err
    }
  }

  function remember(config) {
    cache = config
    cacheAt = Date.now()
    return config
  }

  /** 文件缺失或损坏：返回默认值，并尽力覆盖成合法 JSON；任何失败都不抛。 */
  function fallback() {
    const config = defaults()
    writeState(config).catch(() => {})
    return remember(config)
  }

  async function read() {
    if (cache && Date.now() - cacheAt < 1000) return cache
    try {
      const config = parse(await readFile(env.statePath, 'utf8'))
      if (config) return remember(config)
    } catch {
      // 读不到（含 ENOENT / EACCES）时走默认值
    }
    return fallback()
  }

  /** 同步版本：systemPrompt.section 的 text() 与 apply 启动时必须同步。 */
  function readSync() {
    if (cache && Date.now() - cacheAt < 1000) return cache
    try {
      const config = parse(readFileSync(env.statePath, 'utf8'))
      if (config) return remember(config)
    } catch {
      // 同上
    }
    return fallback()
  }

  /** 只接受已知字段；未提供的字段保持原值。 */
  async function update(patch) {
    const current = await read()
    const next = {
      injectEnabled: typeof patch?.injectEnabled === 'boolean' ? patch.injectEnabled : current.injectEnabled,
      archiveInjectedStoreIds: Array.isArray(patch?.archiveInjectedStoreIds)
        ? sanitizeIds(patch.archiveInjectedStoreIds)
        : current.archiveInjectedStoreIds,
      limits: sanitizeLimits(patch?.limits, current.limits),
      archiveRoot: typeof patch?.archiveRoot === 'string' ? sanitizePath(patch.archiveRoot) : current.archiveRoot,
      activeDir: typeof patch?.activeDir === 'string' ? sanitizePath(patch.activeDir) : current.activeDir,
      projects: typeof patch?.projects === 'string' ? sanitizeProjects(patch.projects) : current.projects,
    }
    await writeState(next)
    return remember(next)
  }

  return { read, readSync, update, path: env.statePath }
}
