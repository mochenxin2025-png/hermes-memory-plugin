// 状态快照：读 16 个存储 → 条目/实体/图谱/健康检查/统计，供 GET /api/state 与注入使用。
import { LIMIT_RANGES } from './paths.js'
import { readStoreFile, readStoreFileSync } from './store-file.js'
import { entryLabel, extractEntities, parseProjects, preview } from './entities.js'

/** 进入图谱的实体：至少被 2 条条目命中，总数上限 180（按 count 降序截断）。 */
const ENTITY_MIN_COUNT = 2
const ENTITY_CAP = 180
/** 健康检查里重复条目的预览长度。 */
const DUPLICATE_PREVIEW = 80
/** 注入用的同步读盘缓存 TTL（毫秒）。 */
const SYNC_TTL_MS = 1000

/** 活跃副本首次使用时尚不存在，按空库处理（写入层会自动创建）。 */
const EMPTY_READ = { readable: true, error: null, chars: 0, entries: [], total: 0, truncated: false }

function missingActive(def, read) {
  return def.source === 'active' && !read.readable && read.error === 'ENOENT'
}

function toEntry(text, projects) {
  const label = entryLabel(text)
  return {
    text,
    preview: preview(text, 60),
    label,
    graphLabel: label || preview(text, 60),
    chars: text.length,
    entities: extractEntities(text, projects),
    entityIds: [],
  }
}

export function createSnapshot(env, settings) {
  let syncAt = 0
  let syncValue = []

  /** 写盘后调用，让注入不再看到旧数据。 */
  function invalidate() {
    syncAt = 0
  }

  /**
   * 注入专用同步视图（只给 systemPrompt.section 的同步 text() 用）。
   * 文件都很小（16 个存储 < 30KB），1 秒缓存足够避免每步重复读盘。
   */
  function syncView() {
    if (Date.now() - syncAt < SYNC_TTL_MS && syncValue.length) return syncValue
    syncValue = env.stores.map(def => {
      let read = readStoreFileSync(def.path)
      if (missingActive(def, read)) read = { ...EMPTY_READ, entries: [] }
      return { def, read }
    })
    syncAt = Date.now()
    return syncValue
  }

  async function build() {
    const config = await settings.read()
    const limits = config.limits
    const projectText = config.projects || process.env.HERMES_MEMORY_PROJECTS || ''
    const projects = parseProjects(projectText)

    // 第一遍：读盘 + 解析条目 + 抽实体
    const stores = []
    for (const def of env.stores) {
      let read = await readStoreFile(def.path)
      if (missingActive(def, read)) read = { ...EMPTY_READ, entries: [] }
      stores.push({ def, read, entries: read.entries.map(text => toEntry(text, projects)) })
    }
    const rows = []
    for (const store of stores) {
      store.entries.forEach((entry, index) => rows.push({ store, index, entry }))
    }

    // 实体聚合：count = 命中条目数，occurrences = 该实体在条目里的总出现次数
    const aggregate = new Map()
    for (const row of rows) {
      for (const hit of row.entry.entities) {
        const current = aggregate.get(hit.id) || { id: hit.id, kind: hit.kind, name: hit.name, count: 0, occurrences: 0 }
        current.count += 1
        current.occurrences += hit.occurrences
        aggregate.set(hit.id, current)
      }
    }
    const entities = [...aggregate.values()]
      .filter(entity => entity.count >= ENTITY_MIN_COUNT)
      .sort((a, b) => b.count - a.count || b.occurrences - a.occurrences || a.id.localeCompare(b.id))
      .slice(0, ENTITY_CAP)
    const universe = new Map(entities.map(entity => [entity.id, entity]))

    // 图谱：条目节点 + 实体节点 + 条目→实体边（权重=命中次数）
    const nodes = []
    const links = []
    for (const row of rows) {
      const nodeId = `n:${row.store.def.id}#${row.index}`
      row.entry.entityIds = row.entry.entities
        .filter(hit => universe.has(hit.id))
        .map(hit => hit.id)
        .sort()
      nodes.push({
        id: nodeId,
        kind: 'entry',
        label: row.entry.graphLabel,
        degree: row.entry.entityIds.length,
        storeId: row.store.def.id,
        source: row.store.def.source,
        profile: row.store.def.profile,
        target: row.store.def.target,
        chars: row.entry.chars,
      })
      for (const hit of row.entry.entities) {
        if (!universe.has(hit.id)) continue
        links.push({ source: nodeId, target: hit.id, weight: hit.occurrences })
      }
    }
    for (const entity of entities) {
      nodes.push({ id: entity.id, kind: 'entity', label: entity.name, degree: entity.count, entityKind: entity.kind })
    }

    // 契约形状的存储视图（limit 是当前生效预算，可低于 Hermes 上限）
    const storeViews = stores.map(({ def, read, entries }) => ({
      id: def.id,
      profile: def.profile,
      target: def.target,
      source: def.source,
      path: def.path,
      limit: limits[def.target],
      chars: read.chars,
      overBudget: def.source === 'active' && read.chars > limits[def.target],
      readable: read.readable,
      error: read.error,
      entries: entries.map((entry, index) => ({
        index,
        text: entry.text,
        preview: entry.preview,
        label: entry.label,
        chars: entry.chars,
        entityIds: entry.entityIds,
      })),
    }))

    // 健康检查：跨存储完全相同的条目 / 活跃超预算 / 读不出的存储
    const grouped = new Map()
    for (const row of rows) {
      const key = row.entry.text.replace(/\s+/g, ' ').trim()
      if (!key) continue
      const list = grouped.get(key) || []
      list.push(row)
      grouped.set(key, list)
    }
    const duplicates = []
    for (const [key, list] of grouped) {
      const storeIds = [...new Set(list.map(row => row.store.def.id))]
      if (storeIds.length < 2) continue
      duplicates.push({ text: key.slice(0, DUPLICATE_PREVIEW), storeIds })
    }
    duplicates.sort((a, b) => b.storeIds.length - a.storeIds.length || a.text.localeCompare(b.text))
    const health = {
      duplicates,
      overBudget: storeViews.filter(store => store.overBudget).map(store => store.id),
      unreadable: storeViews.filter(store => !store.readable).map(store => store.id),
    }

    // 统计：storeCount/entryCount 按契约口径只数档案；total* 含活跃副本。
    const archiveStores = storeViews.filter(store => store.source === 'archive')
    const activeStores = storeViews.filter(store => store.source === 'active')
    const entriesOf = list => list.reduce((sum, store) => sum + store.entries.length, 0)
    const activeMemory = activeStores.find(store => store.target === 'memory')
    const activeUser = activeStores.find(store => store.target === 'user')
    const stats = {
      storeCount: archiveStores.length,
      entryCount: entriesOf(archiveStores),
      entityCount: entities.length,
      linkCount: links.length,
      memoryChars: activeMemory?.chars ?? 0,
      memoryLimit: limits.memory,
      userChars: activeUser?.chars ?? 0,
      userLimit: limits.user,
      activeStoreCount: activeStores.length,
      activeEntryCount: entriesOf(activeStores),
      totalStoreCount: storeViews.length,
      totalEntryCount: entriesOf(storeViews),
    }

    return {
      ok: true,
      generatedAt: new Date().toISOString(),
      sources: { archiveRoot: env.archiveRoot, activeDir: env.activeDir },
      config: {
        memoryLimit: limits.memory,
        userLimit: limits.user,
        limits: { memory: limits.memory, user: limits.user },
        limitRange: {
          memory: { min: LIMIT_RANGES.memory.min, max: LIMIT_RANGES.memory.max },
          user: { min: LIMIT_RANGES.user.min, max: LIMIT_RANGES.user.max },
        },
        injectEnabled: config.injectEnabled,
        archiveInjectedStoreIds: config.archiveInjectedStoreIds,
      },
      stores: storeViews,
      entities: entities.map(entity => ({ id: entity.id, name: entity.name, kind: entity.kind, count: entity.count })),
      graph: { nodes, links },
      health,
      stats,
    }
  }

  return { build, syncView, invalidate }
}
