// 记忆文件的读取、解析与原子写：条目以独占一行的 § 分隔，UTF-8 无 BOM，CRLF 容忍。
import { randomBytes } from 'node:crypto'
import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { readFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'

/** 单存储最多读取/展示的条目数；超出部分在 error 里说明（契约 §3）。 */
export const MAX_ENTRIES = 400
/** op / 工具响应里回传的条目上限。 */
export const MAX_OP_ENTRIES = 60

const SEPARATOR = /\r?\n§\r?\n/

export function parseEntries(text) {
  return text
    .replace(/^\uFEFF/, '')
    .split(SEPARATOR)
    .map(entry => entry.trim())
    .filter(Boolean)
}

/** 写盘格式：LF + 独占一行的 §（Hermes 的 store.py 同时接受 LF/CRLF）。 */
export function serializeEntries(entries) {
  return entries.join('\n§\n')
}

function decode(buffer) {
  const text = buffer.toString('utf8').replace(/^\uFEFF/, '')
  const entries = parseEntries(text)
  const truncated = entries.length > MAX_ENTRIES
  return {
    readable: true,
    error: truncated ? `条目超过 ${MAX_ENTRIES} 条，仅读取前 ${MAX_ENTRIES} 条（共 ${entries.length} 条）` : null,
    chars: text.length,
    entries: truncated ? entries.slice(0, MAX_ENTRIES) : entries,
    total: entries.length,
    truncated,
  }
}

function unreadable(err) {
  return { readable: false, error: String(err?.code || err?.message || '读取失败'), chars: 0, entries: [], total: 0, truncated: false }
}

export async function readStoreFile(file) {
  try {
    return decode(await readFile(file))
  } catch (err) {
    return unreadable(err)
  }
}

/** 同步版本：只给 systemPrompt.section 的同步 text() 用。 */
export function readStoreFileSync(file) {
  try {
    return decode(readFileSync(file))
  } catch (err) {
    return unreadable(err)
  }
}

/** 同目录临时文件 + rename 原子替换；失败时清理临时文件，避免留垃圾。 */
export async function writeStoreFile(file, entries) {
  const text = serializeEntries(entries)
  const dir = dirname(file)
  await mkdir(dir, { recursive: true })
  const tmp = join(dir, `.${basename(file)}.${process.pid}.${randomBytes(4).toString('hex')}.tmp`)
  await writeFile(tmp, text, 'utf8')
  try {
    await rename(tmp, file)
  } catch (err) {
    await unlink(tmp).catch(() => {})
    throw err
  }
  return text.length
}
