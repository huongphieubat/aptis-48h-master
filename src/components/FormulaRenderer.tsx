import React, { useState } from 'react'

export type SlotCode = 'T' | 'C' | 'V' | 'B' | 'E' | 'W' | 'D'

export interface CodebookEntry {
  code: SlotCode
  name: string
  viLabel: string
  grammarRule: string
  appliesTo: string
  badgeLight: string
  badgeDark: string
  pill: string
}

export const UNIVERSAL_CODEBOOK: CodebookEntry[] = [
  {
    code: 'T',
    name: 'Topic',
    viLabel: 'Từ khóa Chủ đề',
    grammarRule: 'Danh từ / V-ing rút thẳng từ câu hỏi của đề',
    appliesTo: 'P1, P2 Q3, P3, P4, Writing P2 & P4',
    badgeLight: 'bg-sky-100 text-sky-950 border-sky-300',
    badgeDark: 'bg-sky-400/20 text-sky-200 border-sky-400/40',
    pill: 'bg-sky-600 text-white',
  },
  {
    code: 'C',
    name: 'Core Clause',
    viLabel: 'Mệnh đề Chốt lõi',
    grammarRule: '[Adj ngắn B2 + Chủ ngữ chứa T] + is/was/are + [Bổ ngữ B2]',
    appliesTo: 'P1, P2 Q2, P3 Q2, P4 Q1, Writing P4 (Mở tin)',
    badgeLight: 'bg-violet-100 text-violet-950 border-violet-300',
    badgeDark: 'bg-violet-400/20 text-violet-200 border-violet-400/40',
    pill: 'bg-violet-600 text-white',
  },
  {
    code: 'V',
    name: 'Verb / Action',
    viLabel: 'Hành động / Giải pháp',
    grammarRule: 'V1 (sau to / had to / wise to) · V-ing (sau try / trong tranh)',
    appliesTo: 'P1, P2 Q1–Q2, P3 Q1–Q2, P4 Q1, Writing P4',
    badgeLight: 'bg-emerald-100 text-emerald-950 border-emerald-300',
    badgeDark: 'bg-emerald-400/20 text-emerald-200 border-emerald-400/40',
    pill: 'bg-emerald-600 text-white',
  },
  {
    code: 'B',
    name: 'Benefit / Reason',
    viLabel: 'Lợi ích / Lý do B2',
    grammarRule: 'V-s/es (sau but also) · V1 (sau helps / lets / would)',
    appliesTo: 'P1, P2 Q3, P3 Q3, P4 Q3, Writing P2 & P4',
    badgeLight: 'bg-amber-100 text-amber-950 border-amber-300',
    badgeDark: 'bg-amber-400/20 text-amber-200 border-amber-400/40',
    pill: 'bg-amber-600 text-white',
  },
  {
    code: 'E',
    name: 'Emotion / State',
    viLabel: 'Cảm xúc / Trạng thái',
    grammarRule: 'Tính từ ngắn (felt/am + Adj) · Danh từ (a deep sense of + N)',
    appliesTo: 'P2 Q1–Q2, P4 Q2 (3 thì), Writing P4',
    badgeLight: 'bg-rose-100 text-rose-950 border-rose-300',
    badgeDark: 'bg-rose-400/20 text-rose-200 border-rose-400/40',
    pill: 'bg-rose-600 text-white',
  },
  {
    code: 'W',
    name: 'When / Where / Who',
    viLabel: 'Mỏ neo Bối cảnh',
    grammarRule: 'Thời gian / Địa điểm / Con người (TP.HCM, Vũng Tàu, Phong)',
    appliesTo: 'P2 Q1–Q2, P4 Q1',
    badgeLight: 'bg-teal-100 text-teal-950 border-teal-300',
    badgeDark: 'bg-teal-400/20 text-teal-200 border-teal-400/40',
    pill: 'bg-teal-600 text-white',
  },
  {
    code: 'D',
    name: 'Difference',
    viLabel: 'Cặp Đối Lập (P3)',
    grammarRule: 'Cặp tính từ ngắn tương phản (while feels [D], looks far more [D])',
    appliesTo: 'Speaking Part 3 Q1',
    badgeLight: 'bg-orange-100 text-orange-950 border-orange-300',
    badgeDark: 'bg-orange-400/20 text-orange-200 border-orange-400/40',
    pill: 'bg-orange-600 text-white',
  },
]

export const SHORT_B2_SWAPS: { longWord: string; shortB2: string; note: string }[] = [
  { longWord: 'genuinely / undeniably', shortB2: 'truly', note: '2 âm · chuẩn B2–C1' },
  { longWord: 'appreciate', shortB2: 'value / love', note: '1–2 âm · không vấp' },
  { longWord: 'strengthen', shortB2: 'build / boost', note: '1 âm · ăn điểm collocation' },
  { longWord: 'exhausted / overwhelmed', shortB2: 'worn out', note: '2 từ 1 âm · phrasal B2' },
  { longWord: 'recharge batteries', shortB2: 'wind down & clear my head', note: '100% từ 1 âm · tự nhiên' },
  { longWord: 'unforgettable / memorable', shortB2: 'lasting / special', note: '2 âm · dễ nhớ' },
  { longWord: 'neighborhood / traditional', shortB2: 'local', note: '2 âm · 0% sai chính tả' },
  { longWord: 'convenient / comfortable', shortB2: 'handy / cozy', note: '2 âm · rất tây' },
  { longWord: 'From my perspective', shortB2: 'In my view', note: 'Dùng chung Speaking & Writing' },
  { longWord: 'advisable / recommendations', shortB2: 'wise / ideas', note: 'Formal Email 0% sai chính tả' },
]

const CODE_MAP = Object.fromEntries(UNIVERSAL_CODEBOOK.map((c) => [c.code, c])) as Record<
  SlotCode,
  CodebookEntry
>

export function stripFormulaMarkers(text: string, keepPauses = false): string {
  // Replace [[X:content]] -> content, and [[content]] -> content
  let out = text.replace(/\[\[(?:[TCVBEWD]:)?(.*?)\]\]/g, '$1')
  if (!keepPauses) {
    out = out
      .replaceAll(' // ', '. ')
      .replaceAll(' / ', ', ')
      .replaceAll('//', '')
      .replaceAll('/', '')
  }
  return out
}

export const FormulaRenderer: React.FC<{
  text: string
  dark?: boolean
  showCodeBadges?: boolean
}> = ({ text, dark = false, showCodeBadges = true }) => {
  const parts = text.split(/(\[\[.*?\]\])/g)
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('[[') && part.endsWith(']]')) {
          const raw = part.slice(2, -2)
          const match = raw.match(/^([TCVBEWD]):([\s\S]*)$/)
          if (match) {
            const code = match[1] as SlotCode
            const content = match[2]
            const style = CODE_MAP[code]
            return (
              <span
                key={idx}
                className={`inline-flex items-baseline gap-1 border font-semibold px-1 py-0.5 rounded mx-0.5 ${
                  dark ? style.badgeDark : style.badgeLight
                }`}
              >
                {showCodeBadges && (
                  <span
                    className={`inline-block text-[9px] font-mono font-extrabold px-1 rounded leading-tight ${style.pill}`}
                  >
                    {code}
                  </span>
                )}
                <span>{content}</span>
              </span>
            )
          }
          // Fallback untagged [[...]]
          return (
            <span
              key={idx}
              className={
                dark
                  ? 'inline bg-amber-400/20 text-amber-200 border border-amber-400/40 font-semibold px-1 py-0.5 rounded'
                  : 'inline bg-amber-100 text-amber-950 border border-amber-300/80 font-semibold px-1 py-0.5 rounded'
              }
            >
              {raw}
            </span>
          )
        }
        return <span key={idx}>{part}</span>
      })}
    </>
  )
}

export const CodebookLegend: React.FC<{
  codes?: SlotCode[]
  compact?: boolean
}> = ({ codes = ['T', 'C', 'V', 'B', 'E', 'W', 'D'], compact = false }) => {
  const [showSwaps, setShowSwaps] = useState(false)
  const entries = codes.map((c) => CODE_MAP[c])
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
            Hệ Quy Ước Ký Hiệu Vạn Năng · Bản Từ Ngắn 1–2 Âm Tiết Chuẩn B2+
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
            Đọc trôi · 0% sai chính tả
          </span>
        </div>
        <button
          onClick={() => setShowSwaps((v) => !v)}
          className="text-[11px] font-bold text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-2.5 py-1 rounded-lg cursor-pointer"
        >
          {showSwaps ? 'Ẩn bảng đổi từ ngắn' : '⚡ Xem 10 từ ngắn chuẩn B2+ đã thay'}
        </button>
      </div>

      {showSwaps && (
        <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {SHORT_B2_SWAPS.map((item) => (
            <div key={item.shortB2} className="rounded-lg bg-white border border-emerald-100 p-2 text-[11px]">
              <div className="text-slate-400 line-through">{item.longWord}</div>
              <div className="font-extrabold text-emerald-800">→ {item.shortB2}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">{item.note}</div>
            </div>
          ))}
        </div>
      )}

      <div className={`grid gap-2 ${compact ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'}`}>
        {entries.map((entry) => (
          <div
            key={entry.code}
            className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 flex items-start gap-2"
          >
            <span
              className={`shrink-0 w-6 h-6 rounded-lg font-mono text-xs font-extrabold flex items-center justify-center ${entry.pill}`}
            >
              {entry.code}
            </span>
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-slate-900 leading-tight">
                {entry.name} <span className="font-normal text-slate-500">({entry.viLabel})</span>
              </div>
              <div className="text-[11px] text-slate-600 leading-snug mt-0.5">
                {entry.grammarRule}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
