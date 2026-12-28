import React, { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, Check as Tick, ClipboardCopy, X } from 'lucide-react'
import { SKILL_NAME, TESTS, type Item, type Section, type Test } from '../data/tests'
import { checkAnswer, countWords, first, isProductive, latest, type Result } from '../lib/assess'
import { useStored } from '../lib/storage'
import { AudioButton, Btn, Card, MicTest, Photo, Recorder } from './ui'

type Ans = Record<string, string>
function mix(n: number, seed: number): number[] {
  const a = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) { seed = (seed * 9301 + 49297) % 233280; const j = Math.floor((seed / 233280) * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a.every((x, i) => x === i) ? a.reverse() : a
}
const startOrder = (n: number, i: number) => mix(n, 17 + i * 31).join(',')

const SELF = ['Tôi đã trả lời đủ mọi câu hỏi trong đề', 'Tôi nói không cần nhìn khung', 'Tôi không dừng quá 3 giây hoặc bỏ dở câu']
const SELF_WRITE = [SELF[0], 'Tôi viết không cần nhìn khung', 'Tôi đã đọc lại và sửa thì, số ít số nhiều']

function grade(section: Section, ans: Ans): { right: number; total: number } {
  let right = 0
  let total = 0
  section.items.forEach((it, i) => {
    if (it.kind === 'mc') { total++; if (ans[i] === String(it.answer)) right++ }
    if (it.kind === 'match') it.rows.forEach((r, k) => { total++; if (ans[`${i}.${k}`] === r.answer) right++ })
    if (it.kind === 'order') (ans[i] ?? startOrder(it.sentences.length, i)).split(',').forEach((v, k) => { total++; if (Number(v) === k) right++ })
    if (it.kind === 'write' || it.kind === 'speak') {
      const text = ans[i] ?? ''
      const checks = it.kind === 'speak' && !text ? [] : checkAnswer(text, it)
      checks.forEach((c) => { total++; if (c.ok) right++ })
    }
  })
  return { right, total }
}

const Mark: React.FC<{ ok: boolean }> = ({ ok }) => ok ? <Tick className="inline h-4 w-4 text-emerald-700" aria-label="đúng" /> : <X className="inline h-4 w-4 text-rose-700" aria-label="sai" />

const ItemView: React.FC<{ it: Item; i: number; ans: Ans; set: (k: string, v: string) => void; done: boolean; transcribe: boolean }> = ({ it, i, ans, set, done, transcribe }) => {
  if (it.kind === 'mc') return (
    <div className="space-y-2">
      <p className="font-semibold text-slate-900">{it.q}</p>
      {it.audio && <AudioButton lines={it.audio} max={done ? 99 : 2} />}
      <div className="flex flex-wrap gap-2">
        {it.options.map((o, k) => {
          const mine = ans[i] === String(k)
          return <Btn key={o} tone={mine ? 'on' : 'plain'} disabled={done} aria-pressed={mine} onClick={() => set(String(i), String(k))} className={done && k === it.answer ? '!opacity-100 ring-2 ring-emerald-500' : ''}>{o}{done && (mine || k === it.answer) && <Mark ok={k === it.answer} />}</Btn>
        })}
      </div>
      {done && it.note && ans[i] !== String(it.answer) && <p className="text-sm text-slate-600">{it.note}</p>}
      {done && it.audio && <details className="text-sm text-slate-600"><summary className="cursor-pointer font-semibold">Lời bài nghe</summary>{it.audio.map((l, k) => <p key={k} className="mt-1">{l.text}</p>)}</details>}
    </div>
  )
  if (it.kind === 'match') return (
    <div className="space-y-3">
      <p className="font-semibold text-slate-900">{it.title}</p>
      {it.intro && <p className="whitespace-pre-line rounded-xl bg-slate-50 p-4 leading-relaxed text-slate-800">{it.intro}</p>}
      {it.audio && <AudioButton lines={it.audio} max={done ? 99 : 2} />}
      {it.rows.map((r, k) => {
        const key = `${i}.${k}`
        return (
          <div key={r.label} className={`gap-3 ${r.label.length > 120 ? 'space-y-2 border-t border-slate-100 pt-3' : 'flex flex-wrap items-center'}`}>
            <span className={r.label.length > 120 ? 'block leading-relaxed text-slate-800' : 'min-w-40 text-slate-800'}>{r.label}</span>
            {r.audio && <AudioButton lines={r.audio} max={done ? 99 : 2} />}
            <select aria-label={r.label.slice(0, 60)} disabled={done} value={ans[key] ?? ''} onChange={(e) => set(key, e.target.value)} className="max-w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm">
              <option value="">Chọn…</option>
              {[...it.options].sort((a, b) => a.localeCompare(b)).map((o) => <option key={o}>{o}</option>)}
            </select>
            {done && <span className="text-sm"><Mark ok={ans[key] === r.answer} /> {ans[key] !== r.answer && <strong>{r.answer}</strong>}</span>}
          </div>
        )
      })}
      {done && (it.audio || it.rows.some((r) => r.audio)) && <details className="text-sm text-slate-600"><summary className="cursor-pointer font-semibold">Lời bài nghe</summary>{(it.audio ?? it.rows.flatMap((r) => r.audio ?? [])).map((l, k) => <p key={k} className="mt-1">{it.audio ? (l.who === 'male' ? 'Man: ' : 'Woman: ') : `Người ${k + 1}: `}{l.text}</p>)}</details>}
    </div>
  )
  if (it.kind === 'order') {
    const cur = (ans[i] ?? startOrder(it.sentences.length, i)).split(',').map(Number)
    const move = (k: number, d: number) => { const n = [...cur]; [n[k], n[k + d]] = [n[k + d], n[k]]; set(String(i), n.join(',')) }
    return (
      <div className="space-y-2">
        <p className="font-semibold text-slate-900">{it.title}</p>
        <p className="rounded-lg bg-slate-100 px-3 py-2 text-slate-800">{it.lead}</p>
        {cur.map((s, k) => (
          <div key={s} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
            <span className="flex-1 text-slate-800">{it.sentences[s]}</span>
            {done ? <span className="text-sm"><Mark ok={s === k} /> {s !== k && `vị trí đúng: ${s + 1}`}</span> : <>
              <Btn aria-label="Đưa lên" disabled={k === 0} onClick={() => move(k, -1)} className="!px-2"><ArrowUp className="h-4 w-4" /></Btn>
              <Btn aria-label="Đưa xuống" disabled={k === cur.length - 1} onClick={() => move(k, 1)} className="!px-2"><ArrowDown className="h-4 w-4" /></Btn></>}
          </div>
        ))}
      </div>
    )
  }
  const text = ans[i] ?? ''
  const checks = text ? checkAnswer(text, it) : []
  return (
    <div className="space-y-3">
      <p className="whitespace-pre-line font-semibold text-slate-900">{it.q}</p>
      {it.kind === 'speak' && it.photos && <Photo ids={it.photos} />}
      {it.kind === 'speak'
        ? <Recorder secs={it.secs} prep={it.prep} transcribe={transcribe} onDone={(t) => set(String(i), t)} />
        : <><textarea value={text} readOnly={done} onChange={(e) => set(String(i), e.target.value)} rows={it.style === 'short' ? 1 : it.max > 100 ? 11 : 4} spellCheck={false} className="w-full rounded-xl border border-slate-300 p-3 leading-relaxed" aria-label={it.q.slice(0, 60)} /><p className="text-sm text-slate-600">{countWords(text)} từ</p></>}
      {it.kind === 'speak' && text && <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700"><strong>Trang nghe được:</strong> {text}</p>}
      {(done || it.kind === 'speak') && checks.map((c) => <p key={c.label} className="text-sm text-slate-700"><Mark ok={c.ok} /> {c.label}</p>)}
      {!(it.kind === 'write' && it.style === 'short') && (it.kind === 'write' ? SELF_WRITE : SELF).map((s, k) => (
        <label key={s} className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={ans[`${i}.self${k}`] === '1'} disabled={done} onChange={(e) => set(`${i}.self${k}`, e.target.checked ? '1' : '')} />{s}</label>
      ))}
    </div>
  )
}

const Runner: React.FC<{ test: Test; section: Section; onExit: () => void; onResult: (r: Result) => void }> = ({ test, section, onExit, onResult }) => {
  const [ans, setAns] = useStored<Ans>(`aptis_v2_ans_${test.id}_${section.skill}`, {})
  const [left, setLeft] = useState(section.minutes * 60)
  const [done, setDone] = useState(false)
  const [transcribe, setTranscribe] = useStored('aptis_v2_transcribe', false)
  const [copied, setCopied] = useState(false)
  const productive = section.skill === 'writing' || section.skill === 'speaking'
  useEffect(() => {
    if (done || left <= 0) return
    const t = window.setTimeout(() => setLeft(left - 1), 1000)
    return () => window.clearTimeout(t)
  }, [left, done])
  const g = useMemo(() => grade(section, ans), [section, ans])
  const pct = g.total ? Math.round((g.right / g.total) * 100) : 0
  const submit = () => { setDone(true); onResult({ test: test.id, skill: section.skill, pct, at: Date.now() }); window.scrollTo({ top: 0 }) }
  const copy = async () => {
    const body = section.items.map((it, i) => (it.kind === 'write' || it.kind === 'speak') && ans[i] ? `ĐỀ: ${it.q}\nBÀI: ${ans[i]}` : '').filter(Boolean).join('\n\n')
    try { await navigator.clipboard.writeText(`Chấm giúp tôi phần ${SKILL_NAME[section.skill]} theo thang chấm Aptis ESOL General. Chỉ ra lỗi, sửa câu sai, và nói bài đang ở mức B1 hay B2.\n\n${body}`); setCopied(true) } catch { setCopied(false) }
  }
  return (
    <div className="space-y-5">
      <div className="sticky top-[104px] z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 px-5 py-3 shadow-sm xl:top-16">
        <h1 className="text-lg font-bold text-slate-900">{test.name}: {SKILL_NAME[section.skill]}</h1>
        <div className="flex items-center gap-3">
          {!done && <span role="timer" className={`font-mono text-xl font-bold tabular-nums ${left < 120 ? 'text-rose-700' : 'text-slate-900'}`}>{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span>}
          {done ? <Btn tone="main" onClick={onExit}>Về danh sách đề</Btn> : <><Btn onClick={onExit}>Thoát, giữ bài làm</Btn><Btn tone="main" onClick={submit}>Nộp bài</Btn></>}
        </div>
      </div>
      {left <= 0 && !done && <p className="rounded-xl bg-rose-50 p-4 font-semibold text-rose-900">Hết giờ. Hãy nộp bài để xem kết quả.</p>}
      {done && (
        <Card title={section.skill === 'speaking' && !g.total ? 'Đã nộp, chưa có bản chữ để chấm' : productive ? `Đạt ${g.right}/${g.total} mục máy kiểm` : `Đúng ${g.right}/${g.total} (${pct}%)`} note={productive ? 'Trang chỉ đếm số từ, từ khóa và từ nối. Con số này không cho biết trình độ. Chép bài để nhờ Claude chấm. Bài Nói cần bật chuyển lời nói thành chữ trước khi nói.' : 'Đây là tỷ lệ đúng trong đề này, không phải điểm trên thang 50 của Hội đồng Anh.'}>
          <div className="flex flex-wrap gap-2">
            {productive && <Btn disabled={section.skill === 'speaking' && !g.total} onClick={() => void copy()}><ClipboardCopy className="h-4 w-4" />{copied ? 'Đã chép, dán vào Claude' : 'Chép bài để nhờ Claude chấm'}</Btn>}
            <Btn onClick={() => { setAns({}); setDone(false); setLeft(section.minutes * 60) }}>Làm lại từ đầu</Btn>
          </div>
        </Card>
      )}
      {section.skill === 'speaking' && !done && (
        <div className="space-y-3 rounded-xl bg-white p-4"><MicTest />
        <label className="flex items-start gap-2 text-sm text-slate-700"><input type="checkbox" className="mt-1" checked={transcribe} onChange={(e) => setTranscribe(e.target.checked)} /><span>Chuyển lời nói thành chữ để đếm từ và nhờ chấm. Khi bật, trình duyệt gửi âm thanh tới dịch vụ nhận giọng nói của hãng trình duyệt. Bản ghi âm trong trang không gửi đi đâu và mất khi đóng trang.</span></label></div>
      )}
      {section.items.map((it, i) => {
        const prev = section.items[i - 1]
        const same = it.kind === 'mc' && it.audioId && prev?.kind === 'mc' && prev.audioId === it.audioId
        const shown = same && it.kind === 'mc' && !done ? { ...it, audio: undefined, q: `${it.q} (cùng bài nghe ở câu trên)` } : it
        return <Card key={i}><ItemView it={shown} i={i} ans={ans} set={(k, v) => setAns((a) => ({ ...a, [k]: v }))} done={done} transcribe={transcribe} /></Card>
      })}
      {!done && <Btn tone="main" onClick={submit}>Nộp bài</Btn>}
    </div>
  )
}

export const TestView: React.FC<{ results: Result[]; addResult: (r: Result) => void }> = ({ results, addResult }) => {
  const [open, setOpen] = useState<{ test: Test; section: Section } | null>(null)
  if (open) return <Runner key={open.test.id + open.section.skill} {...open} onResult={addResult} onExit={() => { setOpen(null); window.scrollTo({ top: 0 }) }} />
  return (
    <div className="space-y-5">
      {TESTS.map((t) => {
        const mine = results.filter((r) => r.test === t.id)
        const l = latest(mine)
        return (
          <Card key={t.id} title={t.name} note={t.about}>
            <div className="divide-y divide-slate-100">
              {t.sections.map((s) => (
                <div key={s.skill} className="flex flex-wrap items-center gap-3 py-3">
                  <span className="min-w-48 font-semibold text-slate-900">{SKILL_NAME[s.skill]}</span>
                  <span className="text-sm text-slate-600">{s.minutes} phút</span>
                  <span className="flex-1 text-sm text-slate-600">{!l[s.skill] ? 'Chưa làm' : isProductive(s.skill) ? 'Đã làm, trang không chấm được trình độ' : `Lần đầu: ${first(mine, s.skill)!.pct}%${first(mine, s.skill) !== l[s.skill] ? `, gần nhất: ${l[s.skill]!.pct}%` : ''}`}</span>
                  <Btn tone={l[s.skill] ? 'plain' : 'main'} onClick={() => { setOpen({ test: t, section: s }); window.scrollTo({ top: 0 }) }}>{l[s.skill] ? 'Làm lại' : 'Bắt đầu'}</Btn>
                </div>
              ))}
            </div>
          </Card>
        )
      })}
      <p className="text-sm text-slate-600">Trước khi thi, nên làm thêm <a className="font-semibold text-indigo-700 underline" href="https://www.britishcouncil.org/exam/english/aptis/prepare-general" target="_blank" rel="noreferrer">đề mẫu của Hội đồng Anh</a> để quen giao diện thật.</p>
    </div>
  )
}
