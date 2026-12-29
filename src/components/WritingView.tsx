import React, { useState } from 'react'
import { ClipboardCopy } from 'lucide-react'
import { ADVICE, fixedEmail } from '../data/fixed'
import { EMAIL_TYPES, FRAME_INFORMAL } from '../data/formula'
import type { Item } from '../data/tests'
import { checkAnswer, countWords } from '../lib/assess'
import { useStored } from '../lib/storage'
import type { MyPrompt } from './SpeakingView'
import { Btn, Card, Frame } from './ui'

const Box: React.FC<{ id: string; q: string; min: number; max: number; style?: 'short' | 'informal' | 'formal'; frame?: string }> = ({ id, q, min, max, style, frame }) => {
  const [text, setText] = useStored(`aptis_v2_w_${id}`, '')
  const [show, setShow] = useState(false)
  const [checked, setChecked] = useState(false)
  const [copied, setCopied] = useState(false)
  const item: Item = { kind: 'write', id, q, min, max, style }
  const copy = async () => { try { await navigator.clipboard.writeText(`Chấm giúp tôi bài Viết này theo thang chấm Aptis ESOL General. Chỉ ra lỗi, sửa câu sai, và nói bài đang ở mức B1 hay B2.\n\nĐỀ: ${q}\n\nBÀI: ${text}`); setCopied(true) } catch { setCopied(false) } }
  return (
    <Card title={`${min}–${max} từ`} note={q}>
      <div className="space-y-3">
        <textarea aria-label={q.slice(0, 60)} rows={max > 100 ? 13 : max > 45 ? 6 : 3} spellCheck={false} value={text} onChange={(e) => { setText(e.target.value); setChecked(false); setCopied(false) }} className="w-full rounded-xl border border-slate-300 p-3 leading-relaxed" />
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm tabular-nums text-slate-600">{countWords(text)} từ</span>
          <Btn onClick={() => setChecked(true)} disabled={!text}>Kiểm tra</Btn>
          {frame && <Btn onClick={() => setShow((s) => !s)}>{show ? 'Ẩn khung' : 'Xem khung'}</Btn>}
          <Btn onClick={() => void copy()} disabled={!text}><ClipboardCopy className="h-4 w-4" />{copied ? 'Đã chép, dán vào Claude' : 'Chép để nhờ Claude chấm'}</Btn>
        </div>
        {checked && <div className="text-sm text-slate-700">{checkAnswer(text, item).map((c) => <p key={c.label}><strong className={c.ok ? 'text-emerald-700' : 'text-rose-700'}>{c.ok ? 'Đạt' : 'Chưa đạt'}:</strong> {c.label}</p>)}<p className="mt-1 text-slate-500">Trang không kiểm được ngữ pháp và mức B2.</p></div>}
        {show && frame && <div className="rounded-xl bg-slate-50 p-4"><Frame text={frame} /></div>}
      </div>
    </Card>
  )
}

export const WritingView: React.FC<{ mine: MyPrompt[]; name: string }> = ({ mine, name }) => {
  const [type, setType] = useState(EMAIL_TYPES[0].id)
  const own = mine.filter((m) => m.kind === 'write')
  const [ownId, setOwnId] = useState<number | null>(null)
  const t = EMAIL_TYPES.find((x) => x.id === type)!
  const custom = own.find((m) => m.id === ownId)
  const notice = custom?.q ?? t.notice
  const key = custom ? `mine${custom.id}` : t.id
  const sign = (s: string) => (name ? s.replace('[Họ tên]', name).replace('[Tên]', name.split(' ').at(-1)!) : s)
  return (
    <div className="space-y-5">
      <Card title="Chọn loại đề" note="Khung giữ nguyên, chỉ đổi câu chốt theo loại đề.">
        <div className="flex flex-wrap gap-2">{EMAIL_TYPES.map((x) => <Btn key={x.id} tone={type === x.id ? 'main' : 'plain'} onClick={() => { setType(x.id); setOwnId(null) }}>{x.name}</Btn>)}</div>
        {own.length > 0 && <label className="mt-4 block text-sm font-semibold text-slate-700">Hoặc dùng tình huống trong Đề của tôi<select className="mt-1 block w-full rounded-lg border border-slate-300 px-2 py-2 font-normal" value={ownId ?? ''} onChange={(e) => setOwnId(e.target.value ? Number(e.target.value) : null)}><option value="">Không dùng</option>{own.map((m) => <option key={m.id} value={m.id}>{m.q.slice(0, 90)}</option>)}</select></label>}
        <div className="mt-4"><Frame text={t.key} /></div>
      </Card>
      {!custom && <><h2 className="text-lg font-bold text-slate-900">{t.club}: Part 2 và 3</h2>
        <Box key={t.id + 'p2'} id={t.id + 'p2'} q={t.p2} min={20} max={30} frame="[Một câu trả lời thẳng câu hỏi]. **I joined this club because I’m interested in** [danh từ hoặc V-ing], **and I’d like to meet new people.**" />
        {t.p3.map((q, i) => <Box key={t.id + i} id={`${t.id}p3${i}`} q={q} min={30} max={40} frame={/advice|What can I do|What should I do|How can I start/i.test(q) ? ADVICE : '[Câu 1 theo kiểu câu hỏi]. **The main reason is that** [câu lý do của bộ A đến F]. [Câu ví dụ của bộ đó].'} />)}</>}
      <h2 className="text-lg font-bold text-slate-900">Part 4</h2>
      <Card><p className="whitespace-pre-line leading-relaxed text-slate-800">{notice}</p></Card>
      <Box key={key + 'f'} id={key + 'f'} q={`Email cho bạn, cũng là hội viên. Tình huống: ${notice}`} min={40} max={50} style="informal" frame={sign(FRAME_INFORMAL)} />
      <Box key={key + 'm'} id={key + 'm'} q={`Email cho quản lý. Tình huống: ${notice}`} min={120} max={150} style="formal" frame={sign(fixedEmail(t.id, t.key))} />
    </div>
  )
}
