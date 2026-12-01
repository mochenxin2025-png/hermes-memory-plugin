// /hermes-memory/* 路由：GET state、POST op。先做 unauthorized 检查（照 dsh-media-desk）。
const MAX_BODY = 256 * 1024

function json(res, status, body) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(JSON.stringify(body))
}

/**
 * Web 服务不会替插件路由鉴权，所以每个请求都要自己走一遍 Host/Origin 和登录凭证检查。
 * 拿不到鉴权服务时一律拒绝。
 * @returns {number|undefined} 拒绝时的状态码；可以继续时为 undefined。
 */
export function requestRejection(ctx, req) {
  const connection = ctx.get('connection')
  if (typeof connection?.requestRejection !== 'function') return 403
  return connection.requestRejection({ headers: req.headers })
}

async function readJson(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY) throw Object.assign(new Error('请求体太大'), { status: 413 })
    chunks.push(chunk)
  }
  const raw = Buffer.concat(chunks)
  if (!raw.length) return {}
  try {
    return JSON.parse(raw.toString('utf8'))
  } catch {
    throw Object.assign(new Error('请求不是有效的 JSON'), { status: 400 })
  }
}

export function registerRoute(ctx, { settings, snapshot, writer }) {
  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: '/hermes-memory',
    handler: async (req, res) => {
      try {
        const rejection = requestRejection(ctx, req)
        if (rejection) {
          json(res, rejection, { ok: false, error: 'unauthorized' })
          return
        }

        const url = new URL(req.url || '/', 'http://localhost')
        const path = url.pathname.replace(/^\/hermes-memory\/?/, '')
        const method = req.method || 'GET'

        if (method === 'GET' || method === 'HEAD') {
          if (path === 'api/state') {
            json(res, 200, await snapshot.build())
            return
          }
          json(res, 404, { ok: false, error: '接口不存在' })
          return
        }
        if (method !== 'POST') {
          res.setHeader('allow', 'GET, POST')
          json(res, 405, { ok: false, error: '不支持的方法' })
          return
        }

        // 写操作拒绝一切跨站请求
        const site = req.headers['sec-fetch-site']
        if (site && site !== 'same-origin' && site !== 'none') {
          json(res, 403, { ok: false, error: '拒绝跨站请求' })
          return
        }
        if (path !== 'api/op') {
          json(res, 404, { ok: false, error: '接口不存在' })
          return
        }

        const body = await readJson(req)
        if (body?.action === 'settings') {
          const config = await settings.update(body)
          snapshot.invalidate()
          json(res, 200, { ok: true, message: '设置已保存', config })
          return
        }
        json(res, 200, await writer.execute(body))
      } catch (err) {
        if (res.headersSent) {
          res.end()
          return
        }
        json(res, err.status || 500, { ok: false, error: err.message || '内部错误' })
      }
    },
  }), 'dsh-hermes-memory: /hermes-memory routes')
}
