// 确定性实体抽取：正则 + 精选词典 + 主题前缀，不调用模型，同一份数据每次结果一致。
// 4 类实体：tool（ASCII 技术词）、path（Windows 路径/URL/文件名）、project（精选项目名，中英都认）、code（反引号/「」片段）。

const TOOL_RE = /[A-Za-z][A-Za-z0-9_.\-]{2,}/g

/** 英文功能词与过于泛化的词：命中它们不构成实体。 */
const STOPWORDS = new Set(`
a an the and or but if then else for from with without into onto over under about above below after before
between during since until when while where which who whom whose what why how this that these those there here
is are was were be been being do does did done have has had can could will would shall should may might must
not no nor yes all any some each every both more most less least many much few other another same such only
also too very just even still yet so than as at by in on of to up down out off per via vs etc eg ie
one two three four five first second next last new old own get set put use used uses using make made need needs
want wants like however therefore because within along across through throughout whether unless although though
upon among around behind beside besides beyond except inside outside toward towards true false null none okay
read reads write writes written file files path paths line lines text texts data item items page pages user users
system systems code codes run runs ran running call calls called case cases test tests tested work works worked
time times day days year years month months week weeks hour hours minute minutes second seconds key keys value values
list lists part parts name names type types level levels area areas point points form forms note notes main best better
good great small large big high low long short right left back top bottom end start stop open close show shows shown
add adds added remove removes removed update updates updated change changes changed keep keeps kept check checks checked
try tries tried see seen look looks find finds found give gives given take takes taken come comes goes went gone
say says said know knows known think thinks thought tell tells told ask asks asked help helps helped let lets
hereby thus hence otherwise instead rather quite really almost enough already again once twice ever never always
sometimes often usually now today tomorrow yesterday soon later earlier recently currently actually exactly
especially particularly generally typically normally probably possibly certainly definitely absolutely completely
totally fully partially mainly mostly nearly approximately roughly directly indirectly quickly slowly easily hardly
merely simply getting got own same done
`.split(/\s+/).filter(Boolean))

/** 精选技术词典：归一化（小写）后作为实体 id，中文别名并入英文名。 */
const TOOL_CANON = new Map([
  // 契约点名要认的词
  ['hermes', 'hermes'], ['dsh', 'dsh'], ['deepseek', 'deepseek'], ['obsidian', 'obsidian'],
  ['github', 'github'], ['mcp', 'mcp'], ['npm', 'npm'], ['git', 'git'], ['python', 'python'],
  ['node', 'node'], ['powershell', 'powershell'], ['vite', 'vite'], ['springboot', 'springboot'],
  ['redis', 'redis'], ['mysql', 'mysql'], ['wechat', 'wechat'], ['微信', 'wechat'],
  ['weixin', 'wechat'], ['wps', 'wps'],
  // 真实记忆里反复出现的技术词
  ['pnpm', 'pnpm'], ['react', 'react'], ['remotion', 'remotion'], ['akshare', 'akshare'],
  ['sqlite', 'sqlite'], ['docker', 'docker'], ['fastapi', 'fastapi'], ['uvicorn', 'uvicorn'],
  ['tailwind', 'tailwind'], ['jwt', 'jwt'], ['mqtt', 'mqtt'], ['websocket', 'websocket'],
  ['whisper', 'whisper'], ['canvas', 'canvas'], ['chrome', 'chrome'], ['pdf', 'pdf'],
  ['excel', 'excel'], ['ppt', 'ppt'], ['ffmpeg', 'ffmpeg'], ['codex', 'codex'],
  ['electron', 'electron'], ['vue', 'vue'], ['vue3', 'vue'], ['mybatis', 'mybatis'],
  ['minimax', 'minimax'], ['tavily', 'tavily'], ['gpu', 'gpu'], ['llm', 'llm'], ['bge', 'bge'],
  ['ps1', 'powershell'], ['pwsh', 'powershell'],
])

/**
 * 项目名：默认为空（不假设任何人的项目名），可用环境变量或 state.json 的 projects 扩展：
 *   HERMES_MEMORY_PROJECTS = "项目名=别名1|别名2;;另一个项目=别名"
 * 中文别名精确匹配，ASCII 别名不区分大小写。
 */
export function parseProjects(raw) {
  const projects = []
  for (const chunk of String(raw || '').split(/;;|\n/)) {
    const text = chunk.trim()
    if (!text) continue
    const eq = text.indexOf('=')
    const name = (eq >= 0 ? text.slice(0, eq) : text).trim()
    if (!name) continue
    const aliases = (eq >= 0 ? text.slice(eq + 1) : '').split('|').map(alias => alias.trim()).filter(Boolean)
    projects.push({ name, aliases: aliases.length ? aliases : [name] })
  }
  return projects
}

const PROJECTS = parseProjects(process.env.HERMES_MEMORY_PROJECTS)

// URL 先收，Windows 路径要跳过 URL 内部（否则 http:// 里的 "p:/" 会被误认成盘符）。
const URL_RE = /https?:\/\/[^\s"'`<>)\]，。；：（）【】]+/gi
const WINDOWS_PATH_RE = /(?<![A-Za-z])[A-Za-z]:[\\/][^\s"'`<>|，。；：（）【】]+/g
const FILE_RE = /[\w\u4e00-\u9fa5][\w\u4e00-\u9fa5.-]*\.(?:md|py|js|mjs|ts|tsx|jsx|json|ya?ml|toml|txt|ini|png|jpe?g|svg|pdf|zip|exe|ps1|sh|css|html|docx|xlsx|pptx)\b/gi
const CODE_RES = [/`([^`\n]{2,40})`/g, /「([^」\n]{2,40})」/g]

/** 去掉句末标点（保留路径结尾的反斜杠）。 */
function trimTail(raw) {
  return raw.replace(/[.,;:!?、。；：）)\]】"'`]+$/g, '')
}

function isAscii(text) {
  return /^[\x00-\x7f]+$/.test(text)
}

function countOccurrences(text, needle, ignoreCase = false) {
  if (!needle) return 0
  const haystack = ignoreCase ? text.toLowerCase() : text
  const target = ignoreCase ? needle.toLowerCase() : needle
  let count = 0
  let from = 0
  while (from < haystack.length) {
    const at = haystack.indexOf(target, from)
    if (at < 0) break
    count += 1
    from = at + target.length
  }
  return count
}

/** 返回归一化后的实体名（也是 id 的一部分）；空字符串表示丢弃。 */
function normalizeName(kind, name) {
  const collapsed = name.replace(/\s+/g, ' ').trim()
  if (!collapsed) return ''
  if (kind === 'tool') {
    const token = collapsed.toLowerCase().replace(/[.\-_]+$/, '')
    // 至少 2 个字母，否则 "v0.16.0" 这类版本号会变成实体
    return token.length >= 3 && (token.match(/[a-z]/g) || []).length >= 2 ? token : ''
  }
  if (kind === 'path') {
    if (/^https?:\/\//i.test(collapsed)) return collapsed.replace(/\/+$/, '').toLowerCase()
    // Windows 路径大小写不敏感，统一成小写 + 反斜杠，D:/x 与 D:\x 合并成同一实体
    return collapsed.replace(/\//g, '\\').replace(/\\+/g, '\\').replace(/\\+$/, '').toLowerCase()
  }
  if (kind === 'code') return collapsed.toLowerCase()
  return collapsed
}

/**
 * 抽出一条条目里的全部实体。
 * @returns {{id:string, kind:'tool'|'path'|'project'|'code', name:string, occurrences:number}[]}
 */
export function extractEntities(text, projects = PROJECTS) {
  const found = new Map()
  const projectList = Array.isArray(projects) ? projects : PROJECTS
  // 项目名不再重复登记成 tool（否则同名项目会同时出现在 tool 和 project 两类里）
  const projectAliases = new Set(projectList.flatMap(project => project.aliases.filter(isAscii).map(alias => alias.toLowerCase())))

  const bump = (kind, name, occurrences = 1) => {
    const normalized = normalizeName(kind, name)
    if (!normalized) return
    const id = `x:${kind}:${normalized}`
    const current = found.get(id)
    if (current) {
      current.occurrences += occurrences
      return
    }
    const display = kind === 'tool' ? (TOOL_CANON.get(normalized) ?? normalized) : name.trim()
    found.set(id, { id, kind, name: display, occurrences })
  }

  // 1) path：URL 先占区间，Windows 路径/文件名跳过已被 URL 覆盖的位置
  const spans = []
  for (const match of text.matchAll(URL_RE)) {
    const raw = trimTail(match[0])
    if (!raw) continue
    bump('path', raw)
    spans.push([match.index ?? 0, (match.index ?? 0) + match[0].length])
  }
  const inUrl = index => spans.some(([start, end]) => index >= start && index < end)
  for (const match of text.matchAll(WINDOWS_PATH_RE)) {
    if (inUrl(match.index ?? 0)) continue
    const raw = trimTail(match[0])
    if (raw.length >= 3) bump('path', raw)
  }
  for (const match of text.matchAll(FILE_RE)) {
    if (inUrl(match.index ?? 0)) continue
    const raw = trimTail(match[0])
    if (raw.length >= 2) bump('path', raw)
  }

  // 2) tool：ASCII 技术词（跳过路径/URL 区间、停用词、纯版本号）
  const pathRanges = [...text.matchAll(URL_RE), ...text.matchAll(WINDOWS_PATH_RE)].map(match => [match.index ?? 0, (match.index ?? 0) + match[0].length])
  for (const match of text.matchAll(TOOL_RE)) {
    const index = match.index ?? 0
    if (pathRanges.some(([start, end]) => index >= start && index < end)) continue
    const lower = match[0].toLowerCase().replace(/[.\-_]+$/, '')
    if (lower.length < 3 || STOPWORDS.has(lower)) continue
    if ((lower.match(/[a-z]/g) || []).length < 2) continue
    if (projectAliases.has(lower)) continue
    bump('tool', TOOL_CANON.get(lower) ?? lower)
  }

  // 3) tool 词典里的中文别名（正则只认 ASCII）
  for (const [alias, canonical] of TOOL_CANON) {
    if (isAscii(alias)) continue
    const count = countOccurrences(text, alias)
    if (count) bump('tool', canonical, count)
  }

  // 4) project：中英别名词典（来自环境变量/state，不内置任何人的项目名）
  for (const project of projectList) {
    let count = 0
    for (const alias of project.aliases) count += countOccurrences(text, alias, isAscii(alias))
    if (count) bump('project', project.name, count)
  }

  // 5) code：反引号 /「」内的短片段
  for (const re of CODE_RES) {
    for (const match of text.matchAll(re)) {
      const raw = (match[1] || '').trim()
      if (raw.length < 2 || raw.length > 40) continue
      bump('code', raw)
    }
  }

  return [...found.values()]
}

const LABEL_RE = /^([^\s：:=，。；、!?！？]{2,14})[：:=]/

/** 主题前缀：开头 `xxx：` / `xxx=`（2–14 字，不含空白），没有则空串。 */
export function entryLabel(text) {
  const first = (text.trim().split(/\r?\n/, 1)[0] || '').trim()
  const match = LABEL_RE.exec(first)
  return match ? match[1] : ''
}

/** 压平空白后截断的预览（默认前 60 字）。 */
export function preview(text, limit = 60) {
  const flat = text.replace(/\s+/g, ' ').trim()
  return flat.length > limit ? flat.slice(0, limit) : flat
}
