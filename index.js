// dsh-hermes-memory Host 半片入口：注册 /hermes-memory 路由、systemPrompt 注入、读写工具。
// 零依赖：只用 Node 内置模块（数据层在 src/host/）。
import { createInjection, registerInjection } from './src/host/injection.js'
import { resolveEnv } from './src/host/paths.js'
import { registerRoute } from './src/host/routes.js'
import { createSettings } from './src/host/settings.js'
import { createSnapshot } from './src/host/snapshot.js'
import { registerTools } from './src/host/tools.js'
import { createWriter } from './src/host/write.js'

export const name = 'dsh-hermes-memory'

// webServer 是硬依赖；systemPrompt / tools / connection 都是可选服务，用 ctx.get 探测。
export const inject = ['webServer']

export function apply(ctx) {
  // 先用默认路径拿到 state.json 位置，再从本机设置里读取路径/预算/项目词典。
  // 路径与项目词典在启动时解析；改完 state.json 后重启插件生效，预算则每次操作实时读取。
  const baseEnv = resolveEnv()
  const settings = createSettings(baseEnv)
  const boot = settings.readSync()
  const env = resolveEnv({
    archiveRoot: boot.archiveRoot,
    activeDir: boot.activeDir,
    limits: boot.limits,
  })

  const snapshot = createSnapshot(env, settings)
  const writer = createWriter(env, snapshot, settings)
  const injectionText = createInjection(env, settings, snapshot)

  registerRoute(ctx, { settings, snapshot, writer })
  registerInjection(ctx, injectionText)
  registerTools(ctx, { snapshot, writer })
}
