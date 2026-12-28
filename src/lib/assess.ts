import type { Item, Skill } from '../data/tests'

export interface Result { test: string; skill: Skill; pct: number; at: number }

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length
}

const STOP = new Set('a an the of to in on at for and or but is are was were be do does did you your me my i it this that they their we our he she his her what why how when where who which with about tell please write email think say can could would will should have has had not more than from by as if one time some people part describe picture compare these two feel dear sorry thank thanks manager members member next month last your'.split(' '))
export function keywords(text: string): string[] {
  return [...new Set((text.toLowerCase().match(/[a-z]{4,}/g) ?? []).filter((w) => !STOP.has(w)))]
}
const LINKS = ['because', 'for example', 'another reason', 'however', 'although', 'while', 'whereas', 'so ', 'but ', 'if ', 'also', 'when ', 'as for', 'later']

export interface Check { label: string; ok: boolean }
const stem = (w: string) => w.slice(0, Math.max(4, w.length - 2))

export function checkAnswer(text: string, item: Item): Check[] {
  if (item.kind !== 'write' && item.kind !== 'speak') return []
  const t = text.toLowerCase().replace(/’/g, "'")
  const n = countWords(text)
  const checks: Check[] = []
  if (item.kind === 'write') {
    checks.push({ label: `Số từ ${n}, yêu cầu ${item.min}–${item.max}`, ok: n >= item.min && n <= item.max })
    if (item.style === 'short') return checks
  } else {
    const min = Math.round(item.secs * 1.4)
    checks.push({ label: `${n} từ, nên từ ${min} trở lên để dùng hết thời gian`, ok: n >= min })
  }
  const keys = keywords(item.q)
  const hit = keys.filter((k) => t.includes(stem(k)))
  checks.push({ label: `Có nhắc từ khóa của đề (${hit.slice(0, 4).join(', ') || 'chưa có'})`, ok: hit.length >= Math.min(2, keys.length) })
  const links = LINKS.filter((l) => t.includes(l))
  checks.push({ label: `Có từ nối (${links.map((l) => l.trim()).slice(0, 4).join(', ') || 'chưa có'})`, ok: links.length >= (n > 90 ? 4 : 2) })
  if (item.kind === 'write' && item.style === 'formal') {
    checks.push({ label: 'Mở và kết trang trọng (Dear…, Yours…)', ok: /dear (sir|madam|manager)/.test(t) && /(yours (faithfully|sincerely)|(best|kind) regards)/.test(t) })
    checks.push({ label: 'Không viết tắt (I’m, don’t…)', ok: !/\b\w+'(m|re|ve|ll|t|d)\b/.test(t) })
  }
  if (item.kind === 'write' && item.style === 'informal') checks.push({ label: 'Mở thân mật (Hi / Hello)', ok: /^\s*(hi|hello|hey|dear)\b/.test(t) })
  return checks
}

export function latest(results: Result[]): Partial<Record<Skill, Result>> {
  const out: Partial<Record<Skill, Result>> = {}
  for (const r of results) if (!out[r.skill] || out[r.skill]!.at < r.at) out[r.skill] = r
  return out
}
/** Nói và Viết: trang không chấm được trình độ, nên không hiện tỷ lệ. */
export const isProductive = (s: Skill) => s === 'speaking' || s === 'writing'

/** Thứ tự ưu tiên: Nói và Viết trước vì trang chưa có điểm thật, rồi đến phần có tỷ lệ LẦN ĐẦU thấp nhất. Làm lại cùng đề thì tỷ lệ tăng do đã nhớ đáp án. */
export function first(results: Result[], skill: Skill): Result | undefined {
  return results.filter((r) => r.skill === skill).sort((x, y) => x.at - y.at)[0]
}
export function weakest(results: Result[]): Skill[] {
  if (!results.length) return []
  const scored = (['listening', 'reading', 'gv'] as Skill[]).filter((s) => first(results, s)).sort((x, y) => first(results, x)!.pct - first(results, y)!.pct)
  return ['speaking', 'writing', ...scored]
}
