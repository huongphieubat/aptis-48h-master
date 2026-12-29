import React, { useState } from 'react'
import { ADVICE, ENDINGS, FEELINGS, JOIN_RULES, PART_FRAMES, SETS, SET_RULES, TRY, WEATHER, sampleEmail } from '../data/fixed'
import { EMAIL_TYPES } from '../data/formula'
import { Btn, Card, Frame } from './ui'

export type Examples = Record<string, string>

export const FixedView: React.FC<{ examples: Examples; setExamples: React.Dispatch<React.SetStateAction<Examples>> }> = ({ examples, setExamples }) => {
  const [edit, setEdit] = useState(false)
  return (
    <div className="space-y-5">
      <Card title="Sáu bộ lý do theo chủ đề" note="Câu 2 là “The main reason is that” cộng câu lý do. Câu 3 là câu ví dụ. Ví dụ nào không đúng chuyện của mình thì sửa.">
        <Btn onClick={() => setEdit((e) => !e)}>{edit ? 'Xong' : 'Sửa câu ví dụ'}</Btn>
        <div className="mt-3 divide-y divide-slate-100">
          {SETS.map((s) => (
            <div key={s.id} className="grid gap-2 py-3 md:grid-cols-[13rem_1fr]">
              <div><p className="font-bold text-slate-900">{s.id}. {s.name}</p><p className="text-sm text-slate-600">{s.topics}</p></div>
              <div className="space-y-1">
                <p className="font-semibold text-indigo-900">{s.reason}</p>
                {edit ? <textarea aria-label={`Ví dụ bộ ${s.id}`} rows={2} value={examples[s.id] ?? s.example} onChange={(e) => setExamples((x) => ({ ...x, [s.id]: e.target.value }))} className="w-full rounded-lg border border-slate-300 p-2" /> : <Frame text={examples[s.id] || s.example} />}
              </div>
            </div>
          ))}
        </div>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">{SET_RULES.map((r) => <li key={r}>{r}</li>)}</ul>
      </Card>
      <Card title="Bốn câu kết">
        <div className="divide-y divide-slate-100">{ENDINGS.map((e) => (
          <div key={e.n} className="grid gap-2 py-3 md:grid-cols-[13rem_1fr]"><p className="text-slate-700"><strong>Kết {e.n}.</strong> {e.when}</p><div><Frame text={`Câu 1: ${e.open}`} /><p className="mt-1 font-semibold text-indigo-900">{e.en}</p></div></div>
        ))}</div>
      </Card>
      <Card title="Ghép thử với đề lạ" note={`Đề hỏi thời tiết không ghép được bộ nào, nói: ${WEATHER}`}>
        <div className="divide-y divide-slate-100">{TRY.map(([q, a, s, k]) => <div key={q} className="py-3"><p className="text-slate-600">{q}</p><p className="font-semibold text-slate-900">{a}</p><p className="text-sm text-slate-600">Bộ: {s}. Kết {k}.</p></div>)}</div>
      </Card>
      <Card title="Nói Part 4: ba câu cho “How did you feel?”"><Frame text={FEELINGS} /></Card>
      <Card title="Viết Part 3: đề xin lời khuyên"><Frame text={ADVICE} /></Card>
      <Card title="Ráp từ vào ô trống cho đúng" note="Từ dễ là đủ, miễn là đúng dạng.">
        <div className="divide-y divide-slate-100">{JOIN_RULES.map(([a, b, c]) => <div key={a} className="grid gap-1 py-2 md:grid-cols-3"><span className="font-semibold text-slate-900">{a}</span><span className="text-slate-700">{b}</span><Frame text={c} /></div>)}</div>
      </Card>
    </div>
  )
}

export const PartsView: React.FC = () => {
  const [mail, setMail] = useState(EMAIL_TYPES[0].id)
  return (
    <div className="space-y-5">
      <p className="text-slate-700">Ví dụ dùng chủ đề bảo tàng để thấy cách thay từ. Chữ đậm là phần học thuộc.</p>
      {PART_FRAMES.map((p) => (
        <Card key={p.id} title={`${p.name}: ${p.len}`} note={p.q}>
          <ol className="divide-y divide-slate-100">{p.rows.map(([k, t], i) => <li key={i} className="grid gap-1 py-2 md:grid-cols-[12rem_1fr]"><span className="text-sm text-slate-600">{i + 1}. {k}</span><Frame text={t} /></li>)}</ol>
          {p.note && <p className="mt-3 text-sm text-slate-700">{p.note}</p>}
        </Card>
      ))}
      <Card title="Viết Part 4, email gửi quản lý: 11 câu, 120–150 từ" note="Sáu câu cuối giữ nguyên cho cả năm loại đề. Chọn loại đề để xem bài mẫu.">
        <div className="flex flex-wrap gap-2">{EMAIL_TYPES.map((x) => <Btn key={x.id} tone={mail === x.id ? 'main' : 'plain'} onClick={() => setMail(x.id)}>{x.name}</Btn>)}</div>
        <div className="mt-4"><Frame text={sampleEmail(mail)} /></div>
      </Card>
    </div>
  )
}
