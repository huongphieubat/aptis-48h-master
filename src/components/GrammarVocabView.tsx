import React, { useState } from 'react'
import { Zap, CheckCircle2, XCircle, RotateCcw } from 'lucide-react'
import { GRAMMAR_CHEATSHEET, GRAMMAR_QUIZ } from '../data/readingAndGrammarData'

export const GrammarVocabView: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [checked, setChecked] = useState(false)

  const score = GRAMMAR_QUIZ.filter((q) => answers[q.id] === q.correctIndex).length

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-2xl bg-gradient-to-r from-violet-950 via-slate-900 to-indigo-950 p-6 text-white shadow-md">
        <div className="space-y-1.5 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-300">
            <Zap className="w-4 h-4" /> Trích gọn từ ON NGU PHAP TONG HOP.docx (Edulife)
          </div>
          <h1 className="text-2xl font-extrabold">
            Grammar & Vocabulary Cấp Tốc (25 Phút · 50 Câu) — Vũ Khí Kéo Biên B1→B2→C1
          </h1>
          <p className="text-sm text-slate-200">
            Chỉ cần nắm chắc <strong>9 chuyên đề cốt lõi</strong> bên dưới là bạn vừa làm gọn 50 câu G&V, vừa tránh sạch lỗi ngữ pháp khi viết Email Writing & nói Speaking!
          </p>
        </div>
      </section>

      {/* 9-Topic Cheat Sheet */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">9 Chuyên Đề Ngữ Pháp & Từ Vựng Cốt Lõi</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GRAMMAR_CHEATSHEET.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <h3 className="text-sm font-extrabold text-indigo-950">{item.title}</h3>
                <p className="text-xs text-slate-700 leading-relaxed">{item.rule}</p>
                <div className="text-[11px] bg-amber-50 border border-amber-100 text-amber-900 rounded-lg px-2.5 py-1.5">
                  <strong>Dấu hiệu:</strong> {item.signalWords}
                </div>
              </div>
              <p className="text-xs font-mono text-indigo-800 bg-indigo-50/70 rounded-lg px-2.5 py-1.5 mt-2">
                {item.example}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Rapid-Fire 15Q Quiz */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Bài Luyện Phản Xạ Nhanh 15 Câu (Grammar + Vocab)
            </h2>
            <p className="text-xs text-slate-500">
              Mục tiêu làm xong trong 6 phút — tập trung vào các bẫy hay xuất hiện nhất trong APTIS.
            </p>
          </div>
          {checked && (
            <span className="text-sm font-mono font-extrabold px-3.5 py-1.5 rounded-full bg-indigo-100 text-indigo-900">
              Kết quả: {score}/{GRAMMAR_QUIZ.length} câu đúng
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {GRAMMAR_QUIZ.map((q, i) => {
            const chosen = answers[q.id]
            const isOk = chosen === q.correctIndex
            return (
              <div key={q.id} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    {i + 1}. {q.question}
                  </span>
                  <span className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    q.type === 'Grammar' ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {q.type}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {q.options.map((opt, idx) => {
                    let cls = 'bg-white border-slate-200 text-slate-800 hover:border-indigo-400'
                    if (checked) {
                      if (idx === q.correctIndex) cls = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold'
                      else if (chosen === idx) cls = 'bg-rose-100 border-rose-400 text-rose-900'
                    } else if (chosen === idx) {
                      cls = 'bg-indigo-600 border-indigo-600 text-white font-bold'
                    }
                    return (
                      <button
                        key={opt}
                        onClick={() => !checked && setAnswers((p) => ({ ...p, [q.id]: idx }))}
                        className={`rounded-lg border px-2.5 py-2 text-xs font-medium text-center transition cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
                {checked && (
                  <div className={`text-xs rounded-lg px-2.5 py-1.5 flex items-start gap-1.5 ${
                    isOk ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'
                  }`}>
                    {isOk ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <span>{q.explanation}</span>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={() => setChecked(true)}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold cursor-pointer"
          >
            Chấm điểm & Xem Giải Thích
          </button>
          {checked && (
            <button
              onClick={() => {
                setAnswers({})
                setChecked(false)
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-200 text-slate-800 text-sm font-bold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Làm lại
            </button>
          )}
        </div>
      </section>
    </div>
  )
}
