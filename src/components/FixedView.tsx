import React, { useState } from 'react'
import { ASSEMBLE, COMMON, CORE, EXTRA, MAIL, PHOTO_WORDS, STORY_WORDS, mail, type Grid } from '../data/fixed'
import { EMAIL_TYPES } from '../data/formula'
import { Btn, Card, Frame } from './ui'

/** Bảng: cột đầu là câu cố định và đứng yên khi cuộn ngang. */
export const GridTable: React.FC<{ g: Grid }> = ({ g }) => {
  const wide = g.head.length > 3
  return (
    <Card title={g.title} note={g.note}>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={g.title}>
        <table className={`w-full border-collapse text-left text-sm ${wide ? 'min-w-[64rem]' : ''}`}>
          <thead><tr>{g.head.map((h, i) => <th key={h} scope="col" className={`border border-slate-200 bg-slate-100 p-2.5 align-top font-bold text-slate-900 ${wide && i === 0 ? 'sticky left-0 w-40 sm:w-56' : ''}`}>{h}</th>)}</tr></thead>
          <tbody>{g.rows.map((r, k) => <tr key={k}>{r.map((c, i) => <td key={i} className={`border border-slate-200 p-2.5 align-top ${wide && i === 0 ? 'sticky left-0 bg-white' : ''}`}><Frame text={c} /></td>)}</tr>)}</tbody>
        </table>
      </div>
    </Card>
  )
}

export const CoreView: React.FC = () => <div className="space-y-5"><GridTable g={CORE} /><GridTable g={ASSEMBLE} /><GridTable g={EXTRA} /></div>

export const WordsView: React.FC = () => {
  const [type, setType] = useState(EMAIL_TYPES[0].id)
  return (
    <div className="space-y-5">
      <GridTable g={COMMON} /><GridTable g={PHOTO_WORDS} /><GridTable g={STORY_WORDS} />
      <Card title="Email quản lý: bài mẫu theo loại đề" note="Chỉ phần chữ thường thay đổi.">
        <div className="flex flex-wrap gap-2">{EMAIL_TYPES.map((x) => <Btn key={x.id} tone={type === x.id ? 'main' : 'plain'} onClick={() => setType(x.id)}>{x.name}</Btn>)}</div>
        <div className="mt-4"><Frame text={mail(MAIL[type])} /></div>
      </Card>
    </div>
  )
}
