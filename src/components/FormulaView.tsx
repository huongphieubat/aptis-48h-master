import React, { useMemo, useState } from 'react'
import { EMAIL_TAIL, ENDINGS, FEELINGS, SETS } from '../data/fixed'
import { BRIDGES, OPENERS, REASONS, STEPS, type Block } from '../data/formula'
import { useStored } from '../lib/storage'
import { FixedView, PartsView, type Examples } from './FixedView'
import { Btn, Card, Frame } from './ui'

interface CardItem { cue: string; answer: string }
const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }

const Recall: React.FC<{ deck: CardItem[] }> = ({ deck }) => {
  const [queue, setQueue] = useState(() => shuffle(deck))
  const [shown, setShown] = useState(false)
  const c = queue[0]
  if (!c) return <div className="space-y-3"><p className="font-semibold text-emerald-800">Đã qua hết {deck.length} thẻ. Quay lại sau vài giờ, nhớ lúc đó mới là nhớ thật.</p><Btn onClick={() => { setQueue(shuffle(deck)); setShown(false) }}>Làm lại</Btn></div>
  const step = (ok: boolean) => { setQueue((q) => (ok ? q.slice(1) : [...q.slice(1, 4), q[0], ...q.slice(4)])); setShown(false) }
  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">Còn {queue.length} thẻ. Nói to câu trả lời trước khi xem.</p>
      <p className="text-xl font-bold text-slate-900">{c.cue}</p>
      {shown ? <><div className="rounded-xl bg-indigo-50 p-4 text-lg"><Frame text={c.answer} /></div><div className="flex gap-2"><Btn tone="main" onClick={() => step(true)}>Nhớ đúng</Btn><Btn onClick={() => step(false)}>Chưa nhớ, hỏi lại</Btn></div></> : <Btn tone="main" onClick={() => setShown(true)}>Xem đáp án</Btn>}
    </div>
  )
}

export const FormulaView: React.FC<{ blocks: Block[] }> = ({ blocks }) => {
  const [mode, setMode] = useState<'fixed' | 'parts' | 'quiz' | 'learn' | 'core' | 'phrases'>('fixed')
  const [examples, setExamples] = useStored<Examples>('aptis_v2_examples', {})
  const quiz = useMemo<CardItem[]>(() => [
    ...SETS.map((s) => ({ cue: `Bộ ${s.id}, ${s.name}: câu lý do cho ${s.topics.split(', ').slice(0, 3).join(', ')}`, answer: `The main reason is that ${s.reason}.` })),
    ...SETS.map((s) => ({ cue: `Bộ ${s.id}, ${s.name}: câu ví dụ`, answer: examples[s.id] || s.example })),
    ...ENDINGS.map((e) => ({ cue: `Câu kết khi đề là: ${e.when}`, answer: e.en })),
    { cue: 'Nói Part 4: “How did you feel?”, ba câu', answer: FEELINGS },
    { cue: 'Email quản lý: sáu câu cuối', answer: EMAIL_TAIL },
  ], [examples])
  const core = useMemo<CardItem[]>(() => [
    ...OPENERS.map((o) => ({ cue: o.ask, answer: o.en })),
    ...REASONS.flatMap((r) => [{ cue: `Lý do về ${r.idea.toLowerCase()}, chiều khen`, answer: r.good }, { cue: `Lý do về ${r.idea.toLowerCase()}, chiều chê`, answer: r.bad }]),
    { cue: 'Bốn bước trả lời', answer: 'Đáp, Lý do, Ví dụ, Kết' },
    { cue: 'Hai câu kết', answer: STEPS[3].en },
    { cue: 'Chưa từng trải qua điều đề hỏi', answer: BRIDGES[0] },
    { cue: 'Không biết nhiều về chủ đề', answer: BRIDGES[1] },
  ], [])
  const phrases = useMemo<CardItem[]>(() => blocks.flatMap((b) => { const p = b.phrases.split('\n').filter(Boolean); return p.map((x, i) => ({ cue: `${b.name}: cụm ${i + 1} trong ${p.length}, gợi ý “${x.split(' ').slice(0, 2).join(' ')}…”`, answer: x })) }), [blocks])
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {([['fixed', 'Câu cố định'], ['parts', 'Khung từng part'], ['quiz', 'Tự kiểm tra câu cố định'], ['learn', 'Công thức chung'], ['core', 'Tự kiểm tra công thức'], ['phrases', 'Tự kiểm tra cụm từ của mình']] as const).map(([id, l]) => <Btn key={id} tone={mode === id ? 'on' : 'plain'} onClick={() => setMode(id)}>{l}</Btn>)}
      </div>
      {mode === 'fixed' && <FixedView {...{ examples, setExamples }} />}
      {mode === 'parts' && <PartsView />}
      {mode === 'quiz' && <Card title="Câu cố định" note="6 lý do, 6 ví dụ, 4 câu kết, và hai cụm dài."><Recall key="quiz" deck={quiz} /></Card>}
      {mode === 'core' && <Card title="Công thức"><Recall key="core" deck={core} /></Card>}
      {mode === 'phrases' && <Card title="Cụm từ trong bối cảnh"><Recall key="phr" deck={phrases} /></Card>}
      {mode === 'learn' && <>
        <Card title="Bốn bước" note="Câu 30 giây nói đủ 4 bước, khoảng 50 đến 55 từ. Câu 45 giây thêm một lý do, khoảng 75 từ.">
          <ol className="grid gap-3 md:grid-cols-2">{STEPS.map((s, i) => <li key={s.name} className="rounded-xl border border-slate-200 p-4"><p className="font-bold text-slate-900">{i + 1}. {s.name}</p><p className="mt-1 text-sm text-slate-700">{s.how}</p><p className="mt-2 font-semibold text-indigo-900">{s.en}</p></li>)}</ol>
        </Card>
        <Card title="Tám mở câu"><div className="divide-y divide-slate-100">{OPENERS.map((o) => <div key={o.id} className="grid gap-1 py-3 md:grid-cols-[18rem_1fr]"><span className="text-slate-600">{o.ask}</span><Frame text={o.en} /></div>)}</div></Card>
        <Card title="Sáu lý do dùng cho mọi chủ đề"><div className="divide-y divide-slate-100">{REASONS.map((r) => <div key={r.idea} className="grid gap-1 py-3 md:grid-cols-[12rem_1fr_1fr]"><span className="text-slate-600">{r.idea}</span><span className="text-slate-900">{r.good}</span><span className="text-slate-900">{r.bad}</span></div>)}</div></Card>
        <Card title="Gặp đề lạ" note="Chép từ khóa vào câu Đáp, chọn khối gần nhất, chọn một lý do. Chưa từng trải qua thì dùng câu nối.">{BRIDGES.map((b) => <div key={b} className="py-1"><Frame text={b} /></div>)}</Card>
      </>}
    </div>
  )
}
