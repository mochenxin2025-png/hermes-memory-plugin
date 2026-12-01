// 数据源、预算与插件状态目录解析：默认路径按当前用户 home 推导，可用环境变量/设置覆盖。
//
//   HERMES_MEMORY_ARCHIVE  Hermes home（含 memories/ 与 profiles/<name>/memories/），默认 ~/.hermes
//   HERMES_MEMORY_ACTIVE   可写活跃副本目录，默认 <DSH_HOME>/hermes-memory/data
//   DSH_HOME               DSH 主目录，默认 ~/.dsh（插件设置也存在这里）
//
// 预算与 Hermes 套件保持一致：MEMORY 2200、USER 1375。允许在区间内下调（见 LIMIT_RANGES），
// 也接受 HERMES_MEMORY_LIMIT / HERMES_MEMORY_USER_LIMIT，但不会超过 Hermes 本体上限。
import { readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

/** 预算上限；与 Hermes 套件（hermes_memory/config.py）一致，不是字节数。 */
export const LIMITS = { memory: 2200, user: 1375 }

/** 可调区间：只允许下调，避免 DSH 侧写出 Hermes 本体无法接受的活跃副本。 */
export const LIMIT_RANGES = {
  memory: { min: 1000, max: 2200 },
  user: { min: 500, max: 1375 },
}

/** 扫描不到 profiles/ 时的兜底名单；正常情况会按 profiles/ 下的实际目录自动发现。 */
export const KNOWN_PROFILES = ['default']

const TARGETS = ['memory', 'user']
const FILE_NAMES = { memory: 'MEMORY.md', user: 'USER.md' }

function envPath(name, fallback) {
  const value = process.env[name]
  return value && value.trim() ? value.trim() : fallback
}

/** 把任意输入归一成区间内的整数预算；非法值回落到该 target 的默认上限。 */
export function clampLimit(target, value) {
  const fallback = LIMITS[target]
  if (!fallback) return 0
  const range = LIMIT_RANGES[target]
  const number = typeof value === 'number' ? value : Number(String(value ?? '').trim())
  if (!Number.isFinite(number) || number <= 0) return fallback
  return Math.min(range.max, Math.max(range.min, Math.round(number)))
}

/** 环境变量里的预算：未设置时返回 undefined，交给调用方决定默认值。 */
function envLimit(target) {
  const name = target === 'memory' ? 'HERMES_MEMORY_LIMIT' : 'HERMES_MEMORY_USER_LIMIT'
  const raw = process.env[name]
  if (raw === undefined || !String(raw).trim()) return undefined
  const number = Number(String(raw).trim())
  return Number.isFinite(number) ? number : undefined
}

/** DSH_HOME：优先环境变量，否则 ~/.dsh。 */
export function dshHome() {
  return envPath('DSH_HOME', join(homedir(), '.dsh'))
}

/** Hermes home：HERMES_MEMORY_ARCHIVE > HERMES_HOME > ~/.hermes。 */
function archiveHome(override) {
  return override || envPath('HERMES_MEMORY_ARCHIVE', envPath('HERMES_HOME', join(homedir(), '.hermes')))
}

/** 可写活跃副本：HERMES_MEMORY_ACTIVE > <DSH_HOME>/hermes-memory/data。 */
function activeHome(override) {
  return override || envPath('HERMES_MEMORY_ACTIVE', join(dshHome(), 'hermes-memory', 'data'))
}

/** 扫描 <archive>/profiles/*；扫不到（目录不存在/为空）时用兜底名单。 */
function discoverProfiles(root) {
  try {
    const names = readdirSync(join(root, 'profiles'), { withFileTypes: true })
      .filter(entry => entry.isDirectory() && !entry.name.startsWith('.'))
      .map(entry => entry.name)
      .sort()
    if (names.length) return names
  } catch {
    // 目录不存在或不可读：退回兜底名单，读取层仍会把缺失文件降级成 readable:false。
  }
  return KNOWN_PROFILES.slice()
}

/**
 * 档案存储（根 memories + 每个 profile）+ 2 个活跃存储，按固定顺序返回。
 * 目录/文件缺失不在这里报错，读取层会降级成 readable:false。
 * overrides 允许调用方用 state.json 里的本机路径与预算覆盖默认值。
 */
export function resolveEnv(overrides = {}) {
  const archiveRoot = archiveHome(overrides.archiveRoot)
  const activeDir = activeHome(overrides.activeDir)
  const profiles = discoverProfiles(archiveRoot)
  const stateLimit = overrides.limits && typeof overrides.limits === 'object' ? overrides.limits : {}
  const limits = {
    memory: clampLimit('memory', stateLimit.memory !== undefined ? stateLimit.memory : envLimit('memory')),
    user: clampLimit('user', stateLimit.user !== undefined ? stateLimit.user : envLimit('user')),
  }
  const stores = []
  for (const profile of ['root', ...profiles]) {
    const dir = profile === 'root'
      ? join(archiveRoot, 'memories')
      : join(archiveRoot, 'profiles', profile, 'memories')
    for (const target of TARGETS) {
      stores.push({
        id: `archive:${profile}:${target}`,
        profile,
        target,
        source: 'archive',
        path: join(dir, FILE_NAMES[target]),
        limit: limits[target],
      })
    }
  }
  for (const target of TARGETS) {
    stores.push({
      id: `active:${target}`,
      profile: 'active',
      target,
      source: 'active',
      path: join(activeDir, FILE_NAMES[target]),
      limit: limits[target],
    })
  }
  return {
    archiveRoot,
    activeDir,
    limits,
    statePath: join(dshHome(), 'plugins', 'dsh-hermes-memory', 'state.json'),
    stores,
  }
}
