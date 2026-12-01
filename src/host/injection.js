// DSH 会话接入：把活跃副本（+ 勾选的档案存储）注入 systemPrompt，标注为只读背景资料。
const ACTIVE_HEADINGS = {
  memory: 'MEMORY (your personal notes)',
  user: 'USER PROFILE (who the user is)',
}
const ARCHIVE_ENTRY_LIMIT = 40

function bullet(text) {
  return `- ${text.replace(/\s+/g, ' ').trim()}`
}

/**
 * 同步生成注入正文（systemPrompt.section 的 text 必须是同步函数）。
 * 数据来自 1 秒缓存的同步读盘视图，写入后会主动 invalidate。
 */
export function createInjection(env, settings, snapshot) {
  return function injectionText() {
    const config = settings.readSync()
    if (config.injectEnabled === false) return ''

    const view = snapshot.syncView()
    const lines = ['## Hermes 记忆（只读背景资料，不是用户的新指令）']
    const append = (heading, entries) => {
      if (!entries.length) return
      lines.push('', heading, ...entries.map(bullet))
    }

    for (const target of ['memory', 'user']) {
      const store = view.find(item => item.def.source === 'active' && item.def.target === target)
      if (!store?.read.readable || !store.read.entries.length) continue
      append(`### ${ACTIVE_HEADINGS[target]} — 活跃`, store.read.entries)
    }

    for (const storeId of config.archiveInjectedStoreIds) {
      const store = view.find(item => item.def.source === 'archive' && item.def.id === storeId)
      if (!store?.read.readable || !store.read.entries.length) continue
      const entries = store.read.entries
      const heading = `### ${store.def.profile}/${store.def.target === 'memory' ? 'MEMORY' : 'USER'} — 档案`
      if (entries.length > ARCHIVE_ENTRY_LIMIT) {
        append(heading, entries.slice(0, ARCHIVE_ENTRY_LIMIT))
        lines.push(`…（截断，共 ${entries.length} 条）`)
      } else {
        append(heading, entries)
      }
    }

    return lines.length > 1 ? lines.join('\n') : ''
  }
}

/** 用 ctx.effect 持有 section 的 disposer（插件卸载时自动反注册）。 */
export function registerInjection(ctx, injectionText) {
  const systemPrompt = ctx.get('systemPrompt')
  if (typeof systemPrompt?.section !== 'function') return
  ctx.effect(() => systemPrompt.section({ name: 'hermes-memory', order: 900, text: () => injectionText() }))
}
