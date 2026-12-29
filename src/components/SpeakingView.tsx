import React, { useMemo, useState } from 'react'
import { ClipboardCopy, Volume2 } from 'lucide-react'
import { ENDINGS, FEELINGS, SETS } from '../data/fixed'
import { OPENERS, SAMPLES, SPEAK_PROMPTS, type Block, type SpeakPart, type Story } from '../data/formula'
import { PHOTO_SETS, type Item, type PhotoId } from '../data/tests'
import { checkAnswer } from '../lib/assess'
import { makeUtterance } from '../lib/speech'
import { useStored } from '../lib/storage'
import { Btn, Card, Frame, MicTest, Photo, Recorder } from './ui'

interface Drill { q: string; secs: number; prep?: number; photos?: PhotoId[]; opener?: string; hint?: string; part: SpeakPart }
export interface MyPrompt { id: number; kind: 'p1' | 'p23' | 'p4' | 'write'; q: string }

const PARTS: { id: SpeakPart; name: string }[] = [{ id: 'p1', name: 'Part 1' }, { id: 'pic', name: 'Tả và so sánh ảnh' }, { id: 'p23', name: 'Part 2 và 3, câu phụ' }, { id: 'p4', name: 'Part 4' }]

export const SpeakingView: React.FC<{ blocks: Block[]; stories: Story[]; mine: MyPrompt[]; setMine: (m: MyPrompt[]) => void }> = ({ blocks, stories, mine, setMine }) => {
  const [view, setView] = useState<'drill' | 'frames' | 'mine'>('drill')
  const [part, setPart] = useState<SpeakPart>('p1')
  const [idx, setIdx] = useState(0)
  const [help, setHelp] = useState(false)
  const [text, setText] = useState('')
  const [transcribe, setTranscribe] = useStored('aptis_v2_transcribe', false)
  const [draft, setDraft] = useState('')
  const [kind, setKind] = useState<MyPrompt['kind']>('p23')

  const pool = useMemo<Drill[]>(() => {
    const time = (p: SpeakPart) => (p === 'p1' ? { secs: 30 } : p === 'p4' ? { secs: 120, prep: 60 } : { secs: 45 })
    const own: Drill[] = mine.filter((m) => m.kind === part).map((m) => ({ q: m.q, part, ...time(part) }))
    if (part === 'pic') return PHOTO_SETS.flatMap((s) => s.qs.map((q): Drill => ({ q, photos: s.photos, secs: 45, part })))
    return [...own, ...SPEAK_PROMPTS.filter((p) => p.part === part).map((p): Drill => ({ ...p, ...time(part) }))]
  }, [part, mine])
  const cur = pool[idx % pool.length]
  const next = (rand: boolean) => { setIdx((n) => (rand ? (n + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length : (n + 1) % pool.length)); setHelp(false); setText('') }
  const item: Item = { kind: 'speak', id: 'x', q: cur.q, secs: cur.secs }
  const add = () => {
    const lines = kind === 'p4' ? draft.split(/\n\s*\n/) : draft.split('\n')
    const clean = lines.map((l) => l.trim()).filter(Boolean)
    if (clean.length) setMine([...clean.map((q, i) => ({ id: Date.now() + i, kind, q })), ...mine])
    setDraft('')
  }
  const [log, setLog] = useState<{ q: string; a: string }[]>([])
  const [copied, setCopied] = useState(false)
  const heard = (a: string) => { setText(a); if (a) { setLog((l) => [...l, { q: cur.q, a }]); setCopied(false) } }
  const copy = async () => {
    try { await navigator.clipboard.writeText(`Chấm giúp tôi phần Nói theo thang chấm Aptis ESOL General. Đây là bản chữ do máy nghe, có thể sai vài từ. Chỉ ra lỗi, sửa câu sai, và nói bài ở mức B1 hay B2.\n\n${log.map((x) => `ĐỀ: ${x.q}\nBÀI: ${x.a}`).join('\n\n')}`); setCopied(true) } catch { setCopied(false) }
  }
  const say = (t: string) => { window.speechSynthesis?.cancel(); window.speechSynthesis?.speak(makeUtterance(t.replace(/\*\*/g, ''), 0.95)) }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {([['drill', 'Luyện đề'], ['frames', 'Khung và bài mẫu'], ['mine', `Đề của tôi (${mine.length})`]] as const).map(([id, l]) => <Btn key={id} tone={view === id ? 'on' : 'plain'} onClick={() => setView(id)}>{l}</Btn>)}
      </div>

      {view === 'drill' && <>
        <Card><MicTest /></Card>
        <div className="flex flex-wrap gap-2">{PARTS.map((p) => <Btn key={p.id} tone={part === p.id ? 'main' : 'plain'} onClick={() => { setPart(p.id); setIdx(0); setHelp(false); setText('') }}>{p.name}</Btn>)}</div>
        <Card>
          <div className="space-y-4">
            <p className="whitespace-pre-line text-xl font-bold text-slate-900">{cur.q}</p>
            {cur.photos && <Photo key={cur.photos.join()} ids={cur.photos} />}
            <Recorder key={part + idx} secs={cur.secs} prep={cur.prep} transcribe={transcribe} onDone={heard} />
            <label className="flex items-start gap-2 text-sm text-slate-600"><input type="checkbox" className="mt-1" checked={transcribe} onChange={(e) => setTranscribe(e.target.checked)} /><span>Chuyển lời nói thành chữ (trình duyệt gửi âm thanh tới dịch vụ nhận giọng nói của hãng trình duyệt)</span></label>
            {text && <div className="space-y-1 rounded-xl bg-slate-50 p-4 text-sm text-slate-700"><p>{text}</p>{checkAnswer(text, item).map((c) => <p key={c.label}><strong className={c.ok ? 'text-emerald-700' : 'text-rose-700'}>{c.ok ? 'Đạt' : 'Chưa đạt'}:</strong> {c.label}</p>)}</div>}
            <div className="flex flex-wrap gap-2"><Btn onClick={() => setHelp((h) => !h)}>{help ? 'Ẩn gợi ý' : 'Gợi ý'}</Btn>{log.length > 0 && <Btn onClick={() => void copy()}><ClipboardCopy className="h-4 w-4" />{copied ? 'Đã chép, dán vào Claude' : `Chép ${log.length} bài nói để nhờ Claude chấm`}</Btn>}{part === 'pic' && <Btn onClick={() => next(false)}>Câu tiếp theo</Btn>}<Btn onClick={() => next(true)}>Đề khác</Btn></div>
            {help && (
              <div className="grid gap-4 border-t border-slate-100 pt-4 text-sm md:grid-cols-3">
                <div><p className="font-bold text-slate-900">Mở câu</p>{cur.part === 'p4' ? <p>I’d like to talk about the time when…</p> : cur.photos && /^(Describe|Compare)/.test(cur.q) ? <Frame text={SAMPLES[cur.photos.length > 1 ? 4 : 2].text} /> : <Frame text={(OPENERS.find((o) => o.id === cur.opener) ?? { en: OPENERS.map((o) => `${o.ask} ${o.en}`).join('\n') }).en} />}</div>
                <div><p className="font-bold text-slate-900">Bối cảnh</p>{cur.part === 'p4' ? stories.filter((s) => s.line).map((s) => <p key={s.id} className={cur.hint?.includes(s.name) ? 'font-semibold text-indigo-900' : ''}>{s.name}: {s.line} ({s.feelings})</p>) : blocks.map((b) => <p key={b.id} className={`whitespace-pre-line ${b.id === cur.hint ? 'mb-2 font-semibold text-indigo-900' : 'hidden'}`}>{b.phrases}</p>)}{cur.part !== 'p4' && !cur.hint && <p>Chọn khối gần nhất: {blocks.map((b) => b.name).join(', ')}.</p>}</div>
                <div><p className="font-bold text-slate-900">Lý do</p>{SETS.map((r) => <p key={r.id}><strong>{r.id}.</strong> {r.reason}</p>)}<p className="mt-2 font-bold text-slate-900">Kết</p>{cur.part === 'p4' && <Frame text={FEELINGS} />}{ENDINGS.map((e) => <p key={e.n}>{e.en}</p>)}</div>
              </div>
            )}
          </div>
        </Card>
      </>}

      {view === 'frames' && SAMPLES.map((s) => (
        <Card key={s.part + s.q} title={s.part} note={s.q}><Frame text={s.text} /><Btn className="mt-3" onClick={() => say(s.text)}><Volume2 className="h-4 w-4" />Nghe</Btn></Card>
      ))}

      {view === 'mine' && (
        <Card title="Đề của tôi" note="Nhập câu hỏi xem được trong nhóm review, mỗi dòng một câu. Với Part 4, cách nhau một dòng trống giữa hai đề. Chỉ nhập câu hỏi, không chép bài trả lời. Đề nhập ở đây được trộn vào phần luyện và chỉ lưu trên trình duyệt này.">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">{([['p1', 'Part 1'], ['p23', 'Part 2, 3'], ['p4', 'Part 4'], ['write', 'Viết: tình huống email']] as const).map(([id, l]) => <Btn key={id} tone={kind === id ? 'on' : 'plain'} onClick={() => setKind(id)}>{l}</Btn>)}</div>
            <textarea aria-label="Câu hỏi muốn thêm" rows={5} value={draft} onChange={(e) => setDraft(e.target.value)} className="w-full rounded-xl border border-slate-300 p-3" />
            <Btn tone="main" onClick={add} disabled={!draft.trim()}>Thêm vào đề luyện</Btn>
            <ul className="divide-y divide-slate-100">{mine.map((m) => <li key={m.id} className="flex items-start justify-between gap-3 py-2"><span className="whitespace-pre-line text-slate-800">{m.q}</span><Btn onClick={() => setMine(mine.filter((x) => x.id !== m.id))}>Xóa</Btn></li>)}</ul>
          </div>
        </Card>
      )}
    </div>
  )
}
