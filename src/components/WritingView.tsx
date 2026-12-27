import React, { useState } from 'react'
import { PenTool, Copy, Check, Sparkles, FileText, ArrowRightLeft, Award } from 'lucide-react'
import {
  WRITING_RULES,
  STYLE_CONVERSION_TABLE,
  THREE_UNIVERSAL_SCENARIOS,
  CLUB_WRITING_SETS,
} from '../data/writingData'
import { fillProfile, type UserProfile } from '../types'

interface WritingViewProps {
  profile: UserProfile
}

function countWords(text: string): number {
  const trimmed = text.trim()
  if (!trimmed) return 0
  return trimmed.split(/\s+/).length
}

function stripBrackets(text: string): string {
  return text.replaceAll('[[', '').replaceAll(']]', '')
}

function WordBadge({ count, min, max }: { count: number; min: number; max: number }) {
  let cls = 'bg-slate-100 text-slate-600'
  let label = `Mục tiêu ${min}–${max} từ`
  if (count > 0 && count < min) {
    cls = 'bg-amber-100 text-amber-800'
    label = `Thiếu ${min - count} từ`
  } else if (count >= min && count <= max) {
    cls = 'bg-emerald-100 text-emerald-800'
    label = 'Chuẩn band B2+!'
  } else if (count > max) {
    cls = 'bg-rose-100 text-rose-800'
    label = `Vượt ${count - max} từ!`
  }
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-bold ${cls}`}>
      {count} từ · {label}
    </span>
  )
}

function FormulaBox({ text }: { text: string }) {
  const parts = text.split(/(\[\[.*?\]\])/g)
  return (
    <>
      {parts.map((part, idx) =>
        part.startsWith('[[') && part.endsWith(']]') ? (
          <span
            key={idx}
            className="inline bg-amber-400/20 text-amber-200 border border-amber-400/40 font-semibold px-1 py-0.5 rounded"
          >
            {part.slice(2, -2)}
          </span>
        ) : (
          <span key={idx}>{part}</span>
        )
      )}
    </>
  )
}

export const WritingView: React.FC<WritingViewProps> = ({ profile }) => {
  const [subTab, setSubTab] = useState<'framework' | 'studio'>('studio')
  const [selectedClubId, setSelectedClubId] = useState(CLUB_WRITING_SETS[0].id)
  const [showSample, setShowSample] = useState<Record<string, boolean>>({})
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const club = CLUB_WRITING_SETS.find((c) => c.id === selectedClubId)!
  const scenario = THREE_UNIVERSAL_SCENARIOS.find((s) => s.id === club.scenarioId)!

  const copyText = (key: string, txt: string) => {
    navigator.clipboard.writeText(stripBrackets(txt))
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 1600)
  }

  const insertTemplate = (draftKey: string, templateText: string) => {
    setDrafts((prev) => ({ ...prev, [draftKey]: templateText }))
  }

  const masterInformalFormula = fillProfile(
    `Hi {{friendName}},\nHow’s it going? Have you seen the email from our [[TÊN CLB]] about [[TÓM TẮT TIN]]? Honestly, I’m [[over the moon / really worried]]! I’m planning to email the manager suggesting [[GIẢI PHÁP 1]] and [[GIẢI PHÁP 2]]. What do you think?\nHugs,\n{{name}}`,
    profile
  )

  const masterFormalFormula = fillProfile(
    `Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been an active member of the [[TÊN CLB]] for five months. I am writing in response to your recent announcement regarding [[TÓM TẮT TÌNH HUỐNG]].\n\nFrankly, I am [[absolutely delighted / deeply concerned]] about this matter. From my perspective, we should consider [[GIẢI PHÁP 1 + V-ing]], as this would [[LÝ DO 1]].\n\nIn addition, it would be advisable to [[GIẢI PHÁP 2]]. Not only would this attract wider support from both young and elderly members, but it would also strengthen our club’s reputation.\n\nI trust these recommendations will prove constructive. I look forward to hearing from you.\n\nSincerely,\n{{fullName}}`,
    profile
  )

  return (
    <div className="space-y-6">
      {/* Banner */}
      <section className="rounded-2xl bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 p-6 text-white shadow-md space-y-4">
        <div className="space-y-1.5 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <Award className="w-4 h-4" /> Nén 29 CLB → Đúng 2 Siêu Nhóm B2–C1 · Tự động điền {profile.fullName}
          </div>
          <h1 className="text-2xl font-extrabold">
            Writing Part 1–4: Cùng 1 Bộ Khung & Từ Vựng B2–C1 (Chỉ Thay 4 Ô Vàng!)
          </h1>
          <p className="text-sm text-slate-200">
            <strong>Siêu Nhóm A (Tin vui / Sự kiện: Book v1, Film, Fitness, Social)</strong> và <strong>Siêu Nhóm B (Sự cố / Đóng cửa: Music, Book v2)</strong> giữ Y HỆT 85% câu chữ & từ vựng B2–C1, giúp bạn gõ nhanh không sót ý và đạt đúng giới hạn từ!
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('studio')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition ${
              subTab === 'studio' ? 'bg-white text-slate-950 shadow' : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <FileText className="w-4 h-4" /> Xưởng Gõ 6 CLB HOT (Tô màu Biến số)
          </button>
          <button
            onClick={() => setSubTab('framework')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition ${
              subTab === 'framework' ? 'bg-white text-slate-950 shadow' : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            <ArrowRightLeft className="w-4 h-4" /> Khung Công Thức B2–C1 & 2 Siêu Nhóm CLB
          </button>
        </div>
      </section>

      {/* FRAMEWORK TAB */}
      {subTab === 'framework' && (
        <div className="space-y-6">
          {/* Pinned B2+ Master Email Formulas */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-slate-900 text-slate-100 p-5 space-y-2.5 border border-amber-400/30">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  CÔNG THỨC EMAIL 1 — INFORMAL (~47 TỪ)
                </span>
                <span className="text-[11px] font-mono text-slate-400">Chữ trắng cố định 100%</span>
              </div>
              <div className="text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                <FormulaBox text={masterInformalFormula} />
              </div>
            </div>
            <div className="rounded-2xl bg-slate-900 text-slate-100 p-5 space-y-2.5 border border-indigo-400/30">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                  CÔNG THỨC EMAIL 2 — FORMAL B2–C1 (~138 TỪ)
                </span>
                <span className="text-[11px] font-mono text-slate-400">KHÔNG viết tắt!</span>
              </div>
              <div className="text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                <FormulaBox text={masterFormalFormula} />
              </div>
            </div>
          </div>

          {/* 2 Super Groups */}
          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              2 Siêu Nhóm Từ Vựng Chung Cho Mọi Đề CLB (Chống Đổi Tình Huống T12/2026)
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {THREE_UNIVERSAL_SCENARIOS.map((sc) => (
                <div key={sc.id} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-3">
                  <span className="inline-block text-xs font-extrabold px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-800">
                    {sc.badge}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900">{sc.title}</h3>
                  <p className="text-xs text-slate-500">
                    <strong>Tình huống:</strong> {sc.examples}
                  </p>
                  <div className="text-xs bg-amber-50 rounded-lg p-2.5 text-amber-900">
                    Cảm xúc cố định: <strong>{sc.feelingInformal}</strong> (Bạn) · <strong>{sc.feelingFormal}</strong> (Manager)
                  </div>
                  <ul className="space-y-1.5 text-xs font-mono text-slate-700">
                    {sc.solutionsEn.map((sol, idx) => (
                      <li key={idx} className="bg-slate-50 rounded-lg p-2.5 border border-slate-200/70">
                        Giải pháp {idx + 1}: {sol}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {WRITING_RULES.map((r) => (
              <div key={r.part} className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-2">
                <div className="text-sm font-extrabold text-indigo-950">{r.part}</div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800">
                    {r.wordLimit}
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    {r.recommendedTime}
                  </span>
                </div>
                <p className="text-xs text-slate-500">{r.style}</p>
                <p className="text-xs text-slate-700 leading-relaxed pt-1 border-t border-slate-100">
                  {fillProfile(r.goldenTip, profile)}
                </p>
              </div>
            ))}
          </div>

          {/* Style Conversion Table */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-3">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <PenTool className="w-5 h-5 text-indigo-600" />
              Bảng Chuyển Đổi Văn Phong Part 4 (Chuẩn B2–C1)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="p-3 font-bold text-slate-700">Mục</th>
                    <th className="p-3 font-bold text-amber-800">Email 1: Gửi bạn {profile.friendName} (40–50 từ)</th>
                    <th className="p-3 font-bold text-indigo-800">Email 2: Gửi Manager (120–150 từ)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {STYLE_CONVERSION_TABLE.map((row) => (
                    <tr key={row.section} className="hover:bg-slate-50/60">
                      <td className="p-3 font-bold text-slate-900 whitespace-nowrap">{row.section}</td>
                      <td className="p-3 font-mono text-xs text-slate-700">{fillProfile(row.informal, profile)}</td>
                      <td className="p-3 font-mono text-xs text-slate-700">{fillProfile(row.formal, profile)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* INTERACTIVE WRITING STUDIO TAB */}
      {subTab === 'studio' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Club selector */}
          <div className="lg:col-span-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
              6 CLB HOT T12 → Nhóm A (4 CLB Tin Vui) · Nhóm B (2 CLB Sự Cố)
            </div>
            {CLUB_WRITING_SETS.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedClubId(item.id)}
                className={`w-full text-left rounded-xl p-3.5 border transition cursor-pointer ${
                  selectedClubId === item.id
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-300'
                }`}
              >
                <div className={`text-[10px] font-bold mb-1 ${selectedClubId === item.id ? 'text-amber-300' : 'text-amber-600'}`}>
                  {item.hotBadge}
                </div>
                <div className="text-xs sm:text-sm font-bold">{item.name}</div>
              </button>
            ))}
          </div>

          {/* Active Club Practice Area */}
          <div className="lg:col-span-8 space-y-5">
            {/* Part 2 */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-slate-900">Part 2 · Câu hỏi ngắn (1 Khung B2 duy nhất · 20–30 từ)</h2>
                <WordBadge count={countWords(drafts[`${club.id}-p2`] || '')} min={20} max={35} />
              </div>
              <p className="text-sm font-semibold text-indigo-900 bg-indigo-50 rounded-xl px-3.5 py-2.5">
                {club.part2Question}
              </p>
              <textarea
                rows={3}
                value={drafts[`${club.id}-p2`] || ''}
                onChange={(e) => setDrafts((prev) => ({ ...prev, [`${club.id}-p2`]: e.target.value }))}
                placeholder="Gõ câu trả lời của bạn (nhắm đúng 25–30 từ)..."
                className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-indigo-500"
              />
              <button
                onClick={() => setShowSample((p) => ({ ...p, [`${club.id}-p2`]: !p[`${club.id}-p2`] }))}
                className="text-xs font-bold text-indigo-700 hover:underline cursor-pointer"
              >
                {showSample[`${club.id}-p2`] ? 'Ẩn bài mẫu' : 'Xem mẫu B2+ (tô màu biến số)'}
              </button>
              {showSample[`${club.id}-p2`] && (
                <div className="rounded-xl bg-slate-900 text-slate-100 p-3.5 text-xs sm:text-sm leading-relaxed">
                  <FormulaBox text={fillProfile(club.part2Sample, profile)} />
                </div>
              )}
            </div>

            {/* Part 3 */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
              <h2 className="text-base font-extrabold text-slate-900">Part 3 · Chat nhóm CLB (30–40 từ/câu)</h2>
              {club.part3Items.map((item, idx) => {
                const key = `${club.id}-p3-${idx}`
                const sample = fillProfile(item.sample, profile)
                return (
                  <div key={key} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold text-slate-800">{item.q}</span>
                      <WordBadge count={countWords(drafts[key] || '')} min={30} max={42} />
                    </div>
                    <textarea
                      rows={2}
                      value={drafts[key] || ''}
                      onChange={(e) => setDrafts((prev) => ({ ...prev, [key]: e.target.value }))}
                      placeholder="Gõ phản hồi chat nhóm 32–38 từ..."
                      className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm outline-none focus:border-indigo-500"
                    />
                    <button
                      onClick={() => setShowSample((p) => ({ ...p, [key]: !p[key] }))}
                      className="text-xs font-bold text-indigo-700 hover:underline cursor-pointer"
                    >
                      {showSample[key] ? 'Ẩn mẫu' : 'Xem mẫu chuẩn B2+'}
                    </button>
                    {showSample[key] && (
                      <div className="rounded-lg bg-slate-900 text-slate-100 p-3 text-xs leading-relaxed">
                        {sample}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Part 4: Two Emails */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h2 className="text-base font-extrabold text-slate-900">Part 4 · Viết 2 Email (85% Cố định · Chữ vàng = Biến số)</h2>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800">
                    {scenario.badge}
                  </span>
                </div>
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs sm:text-sm text-amber-950 font-medium">
                  <strong>Thông báo từ CLB:</strong> “{club.part4Notice}”
                </div>
              </div>

              {/* Email 1 Informal */}
              {(() => {
                const k1 = `${club.id}-e1`
                const sample1 = fillProfile(club.email1Template, profile)
                const frame1 = fillProfile(
                  `Hi {{friendName}},\nHow’s it going? Have you seen the email from our [TÊN CLB] about [TÓM TẮT TIN]? Honestly, I’m ${scenario.feelingInformal}! I’m planning to email the manager suggesting [GIẢI PHÁP 1] and [GIẢI PHÁP 2]. What do you think?\nHugs,\n{{name}}`,
                  profile
                )
                return (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/30 p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-extrabold text-amber-950">
                        Email 1: Gửi bạn thân {profile.friendName} (Informal · 40–50 từ)
                      </span>
                      <WordBadge count={countWords(drafts[k1] || '')} min={40} max={55} />
                    </div>
                    <textarea
                      rows={4}
                      value={drafts[k1] || ''}
                      onChange={(e) => setDrafts((prev) => ({ ...prev, [k1]: e.target.value }))}
                      placeholder="Gõ Email thân mật 45–50 từ..."
                      className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm outline-none focus:border-indigo-500"
                    />
                    <div className="flex flex-wrap gap-3 text-xs">
                      <button
                        onClick={() => insertTemplate(k1, frame1)}
                        className="font-bold text-amber-800 hover:underline cursor-pointer"
                      >
                        + Chèn Khung Công Thức (chỉ điền biến số)
                      </button>
                      <button
                        onClick={() => setShowSample((p) => ({ ...p, [k1]: !p[k1] }))}
                        className="font-bold text-indigo-700 hover:underline cursor-pointer"
                      >
                        {showSample[k1] ? 'Ẩn bài mẫu' : 'Xem bài mẫu (tô màu biến số)'}
                      </button>
                    </div>
                    {showSample[k1] && (
                      <div className="rounded-xl bg-slate-900 text-slate-100 p-4 text-xs sm:text-sm whitespace-pre-line leading-relaxed relative">
                        <button
                          onClick={() => copyText(k1, sample1)}
                          className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded bg-white/10 text-[11px] text-slate-200 hover:bg-white/20 cursor-pointer"
                        >
                          {copiedKey === k1 ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          {copiedKey === k1 ? 'Đã copy' : 'Copy'}
                        </button>
                        <FormulaBox text={sample1} />
                      </div>
                    )}
                  </div>
                )
              })()}

              {/* Email 2 Formal */}
              {(() => {
                const k2 = `${club.id}-e2`
                const sample2 = fillProfile(club.email2Template, profile)
                const frame2 = fillProfile(
                  `Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been an active member of the [TÊN CLB] for five months. I am writing in response to your recent announcement regarding [TÓM TẮT TÌNH HUỐNG].\n\nFrankly, I am ${scenario.feelingFormal} about this matter. From my perspective, we should consider [GIẢI PHÁP 1 + V-ing], as this would [LÝ DO 1].\n\nIn addition, it would be advisable to [GIẢI PHÁP 2]. Not only would this attract wider support from both young and elderly members, but it would also strengthen our club’s reputation.\n\nI trust these recommendations will prove constructive. I look forward to hearing from you.\n\nSincerely,\n{{fullName}}`,
                  profile
                )
                return (
                  <div className="rounded-xl border border-indigo-200 bg-indigo-50/30 p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-extrabold text-indigo-950">
                        Email 2: Gửi Manager CLB (Formal B2–C1 · 120–150 từ · KHÔNG viết tắt!)
                      </span>
                      <WordBadge count={countWords(drafts[k2] || '')} min={120} max={155} />
                    </div>
                    <textarea
                      rows={8}
                      value={drafts[k2] || ''}
                      onChange={(e) => setDrafts((prev) => ({ ...prev, [k2]: e.target.value }))}
                      placeholder="Gõ Email trang trọng 130–145 từ..."
                      className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm outline-none focus:border-indigo-500"
                    />
                    <div className="flex flex-wrap gap-3 text-xs">
                      <button
                        onClick={() => insertTemplate(k2, frame2)}
                        className="font-bold text-indigo-700 hover:underline cursor-pointer"
                      >
                        + Chèn Khung Công Thức B2–C1 (chỉ điền biến số)
                      </button>
                      <button
                        onClick={() => setShowSample((p) => ({ ...p, [k2]: !p[k2] }))}
                        className="font-bold text-emerald-700 hover:underline cursor-pointer"
                      >
                        {showSample[k2] ? 'Ẩn bài mẫu' : 'Xem bài mẫu (tô màu biến số)'}
                      </button>
                    </div>
                    {showSample[k2] && (
                      <div className="rounded-xl bg-slate-900 text-slate-100 p-4 text-xs sm:text-sm whitespace-pre-line leading-relaxed relative">
                        <button
                          onClick={() => copyText(k2, sample2)}
                          className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded bg-white/10 text-[11px] text-slate-200 hover:bg-white/20 cursor-pointer"
                        >
                          {copiedKey === k2 ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          {copiedKey === k2 ? 'Đã copy' : 'Copy'}
                        </button>
                        <FormulaBox text={sample2} />
                      </div>
                    )}
                  </div>
                )
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
