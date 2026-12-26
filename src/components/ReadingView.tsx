import React, { useState, useMemo } from 'react'
import {
  BookMarked,
  ArrowUp,
  ArrowDown,
  Shuffle,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react'
import {
  READING_RULES,
  ORDERING_DRILLS,
  HEADING_PASSAGES,
} from '../data/readingAndGrammarData'

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export const ReadingView: React.FC = () => {
  const [subTab, setSubTab] = useState<'rules' | 'order' | 'headings'>('headings')

  // Ordering drill state
  const [activeOrdId, setActiveOrdId] = useState(ORDERING_DRILLS[0].id)
  const activeOrd = ORDERING_DRILLS.find((o) => o.id === activeOrdId)!
  const [ordList, setOrdList] = useState(() => shuffleArray(ORDERING_DRILLS[0].correctOrder))
  const [ordChecked, setOrdChecked] = useState(false)

  // Heading matching state (with Shuffle anti-memorization mode!)
  const [activeHeadId, setActiveHeadId] = useState(HEADING_PASSAGES[0].id)
  const activeHead = HEADING_PASSAGES.find((h) => h.id === activeHeadId)!
  const [headOrder, setHeadOrder] = useState(() => shuffleArray(HEADING_PASSAGES[0].paragraphs))
  const [headAns, setHeadAns] = useState<Record<string, string>>({})
  const [headChecked, setHeadChecked] = useState(false)

  const headingOptions = useMemo(() => {
    const list = [
      ...activeHead.paragraphs.map((p) => p.correctHeading),
      activeHead.distractorHeading,
    ]
    return list.sort((a, b) => a.localeCompare(b))
  }, [activeHead])

  const selectOrdering = (id: string) => {
    const found = ORDERING_DRILLS.find((o) => o.id === id)!
    setActiveOrdId(id)
    setOrdList(shuffleArray(found.correctOrder))
    setOrdChecked(false)
  }

  const moveOrd = (idx: number, dir: -1 | 1) => {
    if (ordChecked) return
    const target = idx + dir
    if (target < 0 || target >= ordList.length) return
    const next = [...ordList]
    ;[next[idx], next[target]] = [next[target], next[idx]]
    setOrdList(next)
  }

  const selectHeadingPassage = (id: string, doShuffle = true) => {
    const found = HEADING_PASSAGES.find((h) => h.id === id)!
    setActiveHeadId(id)
    setHeadOrder(doShuffle ? shuffleArray(found.paragraphs) : [...found.paragraphs])
    setHeadAns({})
    setHeadChecked(false)
  }

  return (
    <div className="space-y-6">
      {/* Banner */}
      <section className="rounded-2xl bg-gradient-to-r from-sky-950 via-slate-900 to-indigo-950 p-6 text-white shadow-md space-y-4">
        <div className="space-y-1.5 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-300">
            <BookMarked className="w-4 h-4" /> Reading Lab — Kho đề Edulife + Cảnh báo Đảo Đoạn T12/2026
          </div>
          <h1 className="text-2xl font-extrabold">
            Reading Part 1–5: Mẹo Nối Logic & Phòng Luyện Xáo Trộn (Chống Lệch Tủ)
          </h1>
          <p className="text-sm text-slate-200">
            Tháng 12/2026 các bài tủ như <em>Four-Day Workweek</em> và <em>Mountain Summits</em> bị <strong>đảo thứ tự đoạn văn</strong>! Luyện trực tiếp ở chế độ <strong>Xáo trộn ngẫu nhiên</strong> để hiểu đúng từ khóa & paraphrase.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'headings', label: '🔥 Part 5: Nối Tiêu Đề (Chế độ Xáo Trộn)' },
            { id: 'order', label: '🔥 Part 2–3: Sắp Xếp Câu (Films / Transport)' },
            { id: 'rules', label: 'Quy Tắc Vàng 5 Part Reading' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setSubTab(t.id as typeof subTab)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition ${
                subTab === t.id ? 'bg-white text-slate-950 shadow' : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </section>

      {/* RULES */}
      {subTab === 'rules' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {READING_RULES.map((r) => (
            <div key={r.part} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-slate-900">{r.part}</h2>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-800">
                  {r.timeBudget}
                </span>
              </div>
              <p className="text-xs text-slate-500">{r.format}</p>
              <p className="text-sm text-slate-800 bg-slate-50 rounded-xl p-3 border border-slate-200/70">
                <strong className="text-indigo-700">Công thức nhớ nhanh:</strong> {r.mnemonic}
              </p>
              <div className="flex items-start gap-2 text-xs text-amber-900 bg-amber-50 border border-amber-200/70 rounded-lg p-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{r.warningDec2026}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PART 2-3 ORDERING DRILLS */}
      {subTab === 'order' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {ORDERING_DRILLS.map((d) => (
              <button
                key={d.id}
                onClick={() => selectOrdering(d.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition ${
                  activeOrdId === d.id
                    ? 'bg-indigo-600 text-white shadow'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-indigo-300'
                }`}
              >
                {d.title}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">{activeOrd.title}</h2>
                <span className="text-xs font-bold text-amber-700">{activeOrd.hotBadge}</span>
              </div>
              <button
                onClick={() => selectOrdering(activeOrd.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" /> Trộn lại
              </button>
            </div>

            <div className="rounded-xl bg-indigo-50 border border-indigo-200 px-4 py-3 text-sm font-bold text-indigo-950">
              {activeOrd.leadSentence} <span className="text-xs font-normal text-indigo-700">(Câu mẫu cố định)</span>
            </div>

            <div className="space-y-2.5">
              {ordList.map((item, idx) => {
                const isRightSpot = activeOrd.correctOrder[idx].id === item.id
                return (
                  <div
                    key={item.id}
                    className={`rounded-xl border p-3.5 flex items-start gap-3 transition ${
                      ordChecked
                        ? isRightSpot
                          ? 'bg-emerald-50 border-emerald-300'
                          : 'bg-rose-50 border-rose-300'
                        : 'bg-slate-50/70 border-slate-200'
                    }`}
                  >
                    <div className="flex flex-col gap-1 shrink-0">
                      <button
                        onClick={() => moveOrd(idx, -1)}
                        disabled={idx === 0 || ordChecked}
                        className="p-1 rounded bg-white border border-slate-200 hover:bg-indigo-50 disabled:opacity-30 cursor-pointer"
                        title="Đưa lên"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => moveOrd(idx, 1)}
                        disabled={idx === ordList.length - 1 || ordChecked}
                        className="p-1 rounded bg-white border border-slate-200 hover:bg-indigo-50 disabled:opacity-30 cursor-pointer"
                        title="Đưa xuống"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-extrabold px-2 py-0.5 rounded bg-slate-200 text-slate-800">
                          Vị trí {idx + 1}
                        </span>
                        {ordChecked &&
                          (isRightSpot ? (
                            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Chính xác
                            </span>
                          ) : (
                            <span className="text-xs font-bold text-rose-700 flex items-center gap-1">
                              <XCircle className="w-3.5 h-3.5" /> Đúng ra ở vị trí{' '}
                              {activeOrd.correctOrder.findIndex((c) => c.id === item.id) + 1}
                            </span>
                          ))}
                      </div>
                      <p className="text-sm text-slate-800">{item.text}</p>
                      {ordChecked && (
                        <p className="text-xs text-indigo-800 font-medium">
                          💡 Dấu hiệu nối: {item.clue}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setOrdChecked(true)}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold cursor-pointer"
              >
                Kiểm tra thứ tự & Xem dấu hiệu nối
              </button>
              {ordChecked && (
                <button
                  onClick={() => selectOrdering(activeOrd.id)}
                  className="px-4 py-2.5 rounded-xl bg-slate-200 text-slate-800 text-sm font-bold cursor-pointer"
                >
                  Làm lại
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* PART 5 HEADING MATCHING WITH SHUFFLE */}
      {subTab === 'headings' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              {HEADING_PASSAGES.map((p) => (
                <button
                  key={p.id}
                  onClick={() => selectHeadingPassage(p.id, true)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition ${
                    activeHeadId === p.id
                      ? 'bg-indigo-600 text-white shadow'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-indigo-300'
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>
            <button
              onClick={() => selectHeadingPassage(activeHeadId, true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" /> Xáo trộn đoạn (Chống học vẹt)
            </button>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">{activeHead.title}</h2>
                <span className="text-xs font-bold text-amber-700">{activeHead.hotBadge}</span>
              </div>
              <span className="text-xs font-mono text-slate-500">
                7 đoạn văn · 8 tiêu đề (dư 1 tiêu đề nhiễu)
              </span>
            </div>

            <div className="space-y-3">
              {headOrder.map((para, idx) => {
                const chosen = headAns[para.id] || ''
                const isOk = chosen === para.correctHeading
                return (
                  <div
                    key={para.id}
                    className={`rounded-xl border p-4 space-y-2.5 ${
                      headChecked
                        ? isOk
                          ? 'bg-emerald-50/70 border-emerald-300'
                          : 'bg-rose-50/70 border-rose-300'
                        : 'bg-slate-50/50 border-slate-200'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded bg-indigo-100 text-indigo-800 self-start">
                        Đoạn {idx + 1}
                      </span>
                      <select
                        value={chosen}
                        disabled={headChecked}
                        onChange={(e) => setHeadAns((prev) => ({ ...prev, [para.id]: e.target.value }))}
                        className="w-full sm:w-80 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs sm:text-sm font-semibold outline-none focus:border-indigo-500"
                      >
                        <option value="">-- Chọn tiêu đề phù hợp --</option>
                        {headingOptions.map((h) => (
                          <option key={h} value={h}>
                            {h}
                          </option>
                        ))}
                      </select>
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">{para.text}</p>
                    {headChecked && (
                      <div className="text-xs rounded-lg bg-white border border-slate-200 px-3 py-2 space-y-0.5">
                        <div className={`font-bold ${isOk ? 'text-emerald-700' : 'text-rose-700'}`}>
                          {isOk ? '✅ Chính xác!' : `❌ Tiêu đề đúng: ${para.correctHeading}`}
                        </div>
                        <div className="text-indigo-800">
                          <strong>Mỏ neo ý chính:</strong> {para.keyClue}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setHeadChecked(true)}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold cursor-pointer"
              >
                Chấm điểm 7 đoạn ({Object.keys(headAns).length}/7 đã chọn)
              </button>
              {headChecked && (
                <button
                  onClick={() => selectHeadingPassage(activeHeadId, true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-200 text-slate-800 text-sm font-bold cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" /> Xáo trộn & Làm lại
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
