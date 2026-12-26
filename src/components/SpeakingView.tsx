import React, { useState, useEffect, useRef } from 'react'
import {
  Mic,
  Timer,
  Play,
  Pause,
  RotateCcw,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Sparkles,
  Volume2,
} from 'lucide-react'
import {
  SPEAKING_RULES,
  SPEAKING_RESCUE_PHRASES,
  SPEAKING_P1_BANK,
  SPEAKING_PICTURE_DRILLS,
  SPEAKING_P4_TOPICS,
} from '../data/speakingData'
import { fillProfile, type UserProfile } from '../types'

interface SpeakingViewProps {
  profile: UserProfile
}

export const SpeakingView: React.FC<SpeakingViewProps> = ({ profile }) => {
  const [section, setSection] = useState<'rules' | 'p1' | 'pics' | 'p4'>('rules')
  const [selectedPicId, setSelectedPicId] = useState(SPEAKING_PICTURE_DRILLS[0].id)
  const [selectedP4Id, setSelectedP4Id] = useState(SPEAKING_P4_TOPICS[0].id)
  const [hideSamples, setHideSamples] = useState(false)

  // Countdown Exam Timer (30s / 45s / 60s prep / 120s talk)
  const [timerPreset, setTimerPreset] = useState<30 | 45 | 60 | 120>(45)
  const [secondsLeft, setSecondsLeft] = useState<number>(45)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef<number | null>(null)

  useEffect(() => {
    if (running) {
      intervalRef.current = window.setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            setRunning(false)
            if (intervalRef.current) window.clearInterval(intervalRef.current)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current)
    }
  }, [running])

  const selectPreset = (sec: 30 | 45 | 60 | 120) => {
    setRunning(false)
    setTimerPreset(sec)
    setSecondsLeft(sec)
  }

  const speakSample = (text: string) => {
    if (!('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'en-GB'
    utter.rate = 0.95
    window.speechSynthesis.speak(utter)
  }

  const activePic = SPEAKING_PICTURE_DRILLS.find((p) => p.id === selectedPicId)!
  const activeP4 = SPEAKING_P4_TOPICS.find((t) => t.id === selectedP4Id)!

  const progressPct = Math.round((secondsLeft / timerPreset) * 100)

  return (
    <div className="space-y-6">
      {/* Header + Sticky Exam Countdown Bar */}
      <section className="rounded-2xl bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 p-6 text-white shadow-md space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Mic className="w-4 h-4" /> Speaking Studio — Tự động ghép hồ sơ của {profile.name}
            </div>
            <h1 className="text-2xl font-extrabold">
              Speaking Part 1–4: Tả Tranh 5 Lớp + Kéo Mọi Đề Về 4 Mảnh Chuyện
            </h1>
            <p className="text-sm text-indigo-100/90">
              Bấm đồng hồ đếm ngược chuẩn phòng thi British Council, bật chế độ <strong>Ẩn bài mẫu</strong> để tập tự bật miệng nói hết giờ!
            </p>
          </div>

          {/* Live Timer Widget */}
          <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/20 backdrop-blur-md min-w-[270px] space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
                <Timer className="w-4 h-4" /> ĐỒNG HỒ THI THẬT
              </span>
              <span className={`font-mono text-2xl font-extrabold ${secondsLeft <= 5 ? 'text-rose-400' : 'text-white'}`}>
                {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${secondsLeft <= 5 ? 'bg-rose-400' : 'bg-emerald-400'}`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { sec: 30 as const, label: 'P1 (30s)' },
                { sec: 45 as const, label: 'P2/3 (45s)' },
                { sec: 60 as const, label: 'P4 Prep (60s)' },
                { sec: 120 as const, label: 'P4 Nói (120s)' },
              ].map((pr) => (
                <button
                  key={pr.sec}
                  onClick={() => selectPreset(pr.sec)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                    timerPreset === pr.sec ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-indigo-100 hover:bg-white/20'
                  }`}
                >
                  {pr.label}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setRunning((r) => !r)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 py-1.5 text-xs font-extrabold cursor-pointer"
              >
                {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {running ? 'Tạm dừng' : 'Bắt đầu nói'}
              </button>
              <button
                onClick={() => selectPreset(timerPreset)}
                className="px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Navigation + Hide toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/15">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'rules', label: '1. Nguyên tắc & Khung Tả Tranh' },
              { id: 'p1', label: '2. Part 1 (Cá nhân · 30s)' },
              { id: 'pics', label: '3. Part 2 & 3 Tranh HOT T12 (45s)' },
              { id: 'p4', label: '4. Part 4 (10 Đề Vàng · 120s)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSection(tab.id as typeof section)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition ${
                  section === tab.id ? 'bg-white text-slate-950' : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setHideSamples((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-amber-300 cursor-pointer"
          >
            {hideSamples ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {hideSamples ? 'Đang ẩn bài mẫu (Bấm để hiện)' : 'Ẩn bài mẫu để tự luyện'}
          </button>
        </div>
      </section>

      {/* SECTION 1: RULES & 5-LAYER PICTURE FORMULA */}
      {section === 'rules' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SPEAKING_RULES.map((r) => (
              <div key={r.part} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-extrabold text-indigo-950">{r.part}</h2>
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                    {r.time}
                  </span>
                </div>
                <p className="text-xs text-slate-500">{r.format}</p>
                <p className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">
                  {r.ruleSummary}
                </p>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {r.formula.map((f, idx) => (
                    <li key={idx} className="font-mono bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-200/70">
                      {fillProfile(f, profile)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 space-y-3">
            <h3 className="text-base font-extrabold text-amber-950 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600" />
              4 Câu Cứu Nguy Khi Đứng Hình (Học thuộc để không bao giờ im lặng!)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {SPEAKING_RESCUE_PHRASES.map((item) => (
                <div key={item.label} className="rounded-xl bg-white border border-amber-200/80 p-3.5">
                  <div className="text-xs font-bold text-amber-900 mb-1">{item.label}</div>
                  <div className="text-sm font-mono text-slate-800">“{item.phrase}”</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: PART 1 */}
      {section === 'p1' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SPEAKING_P1_BANK.map((item) => {
            const ans = fillProfile(item.answer, profile)
            return (
              <div key={item.q} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900">{item.q}</h3>
                  <button
                    onClick={() => speakSample(ans)}
                    className="shrink-0 p-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 cursor-pointer"
                    title="Nghe phát âm mẫu"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                {hideSamples ? (
                  <div className="rounded-xl bg-slate-100 p-4 text-xs text-slate-500 italic text-center">
                    Đang ẩn bài mẫu — Bấm Timer 30s ở trên và tự trả lời bằng Mảnh 1!
                  </div>
                ) : (
                  <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 rounded-xl p-3.5 border border-slate-200/60">
                    {ans}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* SECTION 3: PART 2 & 3 PICTURES */}
      {section === 'pics' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
              8 Đề Tranh HOT Tháng 12/2026 (Bắt buộc tả đúng bối cảnh ảnh)
            </div>
            {SPEAKING_PICTURE_DRILLS.map((pic) => (
              <button
                key={pic.id}
                onClick={() => setSelectedPicId(pic.id)}
                className={`w-full text-left rounded-xl p-3.5 border transition cursor-pointer ${
                  selectedPicId === pic.id
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                    selectedPicId === pic.id ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-700'
                  }`}>
                    {pic.part}
                  </span>
                  <span className={`text-[10px] font-bold ${selectedPicId === pic.id ? 'text-amber-300' : 'text-amber-600'}`}>
                    {pic.hotDate}
                  </span>
                </div>
                <div className="text-xs sm:text-sm font-bold">{pic.title}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-indigo-600" />
                <h2 className="text-lg font-extrabold text-slate-900">{activePic.title}</h2>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900">
                {activePic.part} · 45s/câu
              </span>
            </div>

            {[
              { label: 'Q1 (Bắt buộc bám đúng ảnh — Khung 5 lớp)', prompt: activePic.q1Prompt, sample: activePic.q1Sample },
              { label: 'Q2 (Kéo về Vũ trụ Câu chuyện của bạn)', prompt: activePic.q2Prompt, sample: activePic.q2Sample },
              { label: 'Q3 (Quan điểm chung — Firstly / Secondly)', prompt: activePic.q3Prompt, sample: activePic.q3Sample },
            ].map((q) => {
              const txt = fillProfile(q.sample, profile)
              return (
                <div key={q.label} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">
                      {q.label}
                    </span>
                    <button
                      onClick={() => speakSample(txt)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Nghe mẫu
                    </button>
                  </div>
                  <div className="text-sm font-bold text-slate-900">{q.prompt}</div>
                  {hideSamples ? (
                    <div className="text-xs italic text-slate-500 py-2">
                      Đang ẩn bài mẫu — Bấm Timer 45s và tự nói to!
                    </div>
                  ) : (
                    <p className="text-sm text-slate-700 leading-relaxed bg-white rounded-lg p-3 border border-slate-200/70">
                      {txt}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* SECTION 4: PART 4 */}
      {section === 'p4' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
              10 Đề Tủ Part 4 (Đều xoay quanh Mảnh 2 & Mảnh 3!)
            </div>
            {SPEAKING_P4_TOPICS.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedP4Id(t.id)}
                className={`w-full text-left rounded-xl p-3 border transition cursor-pointer ${
                  selectedP4Id === t.id
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                    selectedP4Id === t.id
                      ? 'bg-white/20 text-white'
                      : t.chapter === 'work'
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'bg-amber-50 text-amber-800'
                  }`}>
                    {t.chapter === 'work' ? 'MẢNH 2: Công việc & Tiếng Anh' : 'MẢNH 3: Chuyến đi cuối tuần'}
                  </span>
                  {t.hotDec2026 && (
                    <span className="text-[10px] font-bold text-amber-300 bg-amber-900/40 px-1.5 py-0.5 rounded">
                      HOT T12
                    </span>
                  )}
                </div>
                <div className="text-xs font-bold leading-snug">{t.title}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="space-y-2 pb-3 border-b border-slate-100">
              <h2 className="text-lg font-extrabold text-slate-900">{activeP4.title}</h2>
              <div className="rounded-xl bg-indigo-50/70 border border-indigo-100 p-3.5 space-y-1 text-xs sm:text-sm text-indigo-950">
                <div><strong>Q1:</strong> {activeP4.q1}</div>
                <div><strong>Q2:</strong> {activeP4.q2}</div>
                <div><strong>Q3:</strong> {activeP4.q3}</div>
              </div>
              <div className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-3 py-2">
                Trục cảm xúc Edulife (Before → During → After): <span className="font-mono">{activeP4.emotionFlow}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Bài nói mẫu 120 giây (Tự động điền hồ sơ {profile.name})
              </span>
              <button
                onClick={() => speakSample(fillProfile(activeP4.fullSample120s, profile))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Nghe đọc mẫu toàn bài
              </button>
            </div>

            {hideSamples ? (
              <div className="rounded-xl bg-slate-100 p-8 text-center text-sm text-slate-500 space-y-2">
                <p className="font-bold text-slate-700">Chế độ tự luyện đang bật</p>
                <p className="text-xs">
                  Bấm <strong>P4 Prep (60s)</strong> để ghi 3 gạch đầu dòng (Chuyện gì · 3 Cảm xúc · 2 Lý do), sau đó bấm <strong>P4 Nói (120s)</strong> và nói liền mạch!
                </p>
              </div>
            ) : (
              <div className="rounded-xl bg-slate-900 text-slate-100 p-5 text-sm leading-relaxed whitespace-pre-line">
                {fillProfile(activeP4.fullSample120s, profile)}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
