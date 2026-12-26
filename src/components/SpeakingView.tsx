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
  Table2,
  LayoutGrid,
  Flame,
  Award,
} from 'lucide-react'
import {
  SPEAKING_MASTER_SKELETONS,
  SPEAKING_RESCUE_PHRASES,
  SPEAKING_P1_ALL_22,
  SPEAKING_PICTURE_DRILLS,
  SPEAKING_P4_TOPICS,
  buildP1Template,
  buildP4Template,
} from '../data/speakingData'
import { fillProfile, type UserProfile } from '../types'

interface SpeakingViewProps {
  profile: UserProfile
}

function stripFormulaMarkers(text: string): string {
  return text
    .replaceAll('[[', '')
    .replaceAll(']]', '')
    .replaceAll(' // ', '. ')
    .replaceAll(' / ', ', ')
    .replaceAll('//', '')
    .replaceAll('/', '')
}

function FormulaText({ text, dark = false }: { text: string; dark?: boolean }) {
  const parts = text.split(/(\[\[.*?\]\])/g)
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('[[') && part.endsWith(']]')) {
          const inner = part.slice(2, -2)
          return (
            <span
              key={idx}
              className={
                dark
                  ? 'inline bg-amber-400/20 text-amber-200 border border-amber-400/40 font-semibold px-1 py-0.5 rounded'
                  : 'inline bg-amber-100 text-amber-950 border border-amber-300/80 font-semibold px-1 py-0.5 rounded'
              }
            >
              {inner}
            </span>
          )
        }
        return <span key={idx}>{part}</span>
      })}
    </>
  )
}

export const SpeakingView: React.FC<SpeakingViewProps> = ({ profile }) => {
  const [section, setSection] = useState<'rules' | 'p1' | 'pics' | 'p4'>('p1')
  const [p1Mode, setP1Mode] = useState<'cards' | 'matrix'>('cards')
  const [p1HotOnly, setP1HotOnly] = useState(false)
  const [p1Opener, setP1Opener] = useState<'When it comes to' | 'Speaking of' | 'Honestly, regarding'>('When it comes to')

  const [selectedPicId, setSelectedPicId] = useState(SPEAKING_PICTURE_DRILLS[0].id)
  const [selectedP4Id, setSelectedP4Id] = useState(SPEAKING_P4_TOPICS[0].id)
  const [hideSamples, setHideSamples] = useState(false)

  // Countdown Exam Timer (30s / 45s / 60s prep / 120s talk)
  const [timerPreset, setTimerPreset] = useState<30 | 45 | 60 | 120>(30)
  const [secondsLeft, setSecondsLeft] = useState<number>(30)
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

  const speakSample = (rawTemplate: string) => {
    if (!('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const clean = stripFormulaMarkers(fillProfile(rawTemplate, profile))
    const utter = new SpeechSynthesisUtterance(clean)
    utter.lang = 'en-GB'
    utter.rate = 0.95
    window.speechSynthesis.speak(utter)
  }

  const activePic = SPEAKING_PICTURE_DRILLS.find((p) => p.id === selectedPicId)!
  const activeP4 = SPEAKING_P4_TOPICS.find((t) => t.id === selectedP4Id)!
  const visibleP1 = p1HotOnly ? SPEAKING_P1_ALL_22.filter((i) => i.hotDec2026) : SPEAKING_P1_ALL_22

  const progressPct = Math.round((secondsLeft / timerPreset) * 100)

  return (
    <div className="space-y-6">
      {/* Header + Sticky Exam Countdown Bar */}
      <section className="rounded-2xl bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 p-6 text-white shadow-md space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Award className="w-4 h-4" /> Hệ Công Thức Toán Học Chuẩn B2+ · Hồ sơ {profile.name}
            </div>
            <h1 className="text-2xl font-extrabold">
              Speaking Part 1–4: Học 1 Khung Xương Cố Định (75%) — Chỉ Thay Biến Số (25%)
            </h1>
            <p className="text-sm text-indigo-100/90 leading-relaxed">
              Ngữ pháp B2+ (<em>mệnh đề quan hệ, Even though, câu chẻ What I appreciate most..., not only... but also...</em>) đã được <strong>cài cứng sẵn vào khung cố định</strong>. Phần tô màu vàng là biến số duy nhất thay theo đề!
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
              { id: 'rules', label: '1. 4 Công Thức Xương B2+' },
              { id: 'p1', label: '2. Part 1 (Đủ 22 Chủ Đề · 1 Công Thức)' },
              { id: 'pics', label: '3. Part 2 & 3 Tranh HOT T12 (45s)' },
              { id: 'p4', label: '4. Part 4 (10 Đề · 1 Công Thức 120s)' },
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

      {/* SECTION 1: 4 MASTER B2+ SKELETONS */}
      {section === 'rules' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4">
            {SPEAKING_MASTER_SKELETONS.map((r) => (
              <div key={r.part} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base sm:text-lg font-extrabold text-indigo-950">{r.part}</h2>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {r.b2Badge}
                    </span>
                    <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                      {r.time}
                    </span>
                  </div>
                </div>
                <p className="text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200/80 rounded-lg px-3 py-2">
                  💡 {r.perExamNote}
                </p>
                <div className="rounded-xl bg-slate-900 text-slate-100 p-4 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-normal">
                  <FormulaText text={fillProfile(r.fixedSkeleton, profile)} dark />
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {r.b2Features.map((feat) => (
                    <span key={feat} className="text-[11px] font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg">
                      ✓ {feat}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 space-y-3">
            <h3 className="text-base font-extrabold text-amber-950 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600" />
              4 Cụm Cứu Nguy & Đổi Nhịp Chuẩn B2+
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {SPEAKING_RESCUE_PHRASES.map((item) => (
                <div key={item.label} className="rounded-xl bg-white border border-amber-200/80 p-3.5">
                  <div className="text-xs font-bold text-amber-900 mb-1">{item.label}</div>
                  <div className="text-xs sm:text-sm font-mono text-slate-800">“{item.phrase}”</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: PART 1 — ALL 22 TOPICS ON ONE SINGLE B2+ FORMULA */}
      {section === 'p1' && (
        <div className="space-y-5">
          {/* Pinned Master Equation Box */}
          <div className="rounded-2xl bg-slate-900 text-white p-5 shadow-md space-y-3 border border-indigo-500/30">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Mic className="w-4 h-4 text-amber-300" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  CÔNG THỨC TOÁN HỌC B2+ DUY NHẤT CHO CẢ 22 CHỦ ĐỀ PART 1 (~28 GIÂY)
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-slate-300">Đầu câu (đổi giữa 3 câu thi):</span>
                {(['When it comes to', 'Speaking of', 'Honestly, regarding'] as const).map((op, i) => (
                  <button
                    key={op}
                    onClick={() => setP1Opener(op)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                      p1Opener === op ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    Q{i + 1}: {op}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-white/5 border border-white/10 p-3.5 text-xs sm:text-sm leading-relaxed">
              <FormulaText
                text={`${p1Opener} [[A: CHỦ ĐỀ]], / I would say that [[B: CHỐT CHÍNH]], / which is something I genuinely value in my daily life. // Even though I have a pretty hectic schedule as ${profile.job} in ${profile.city}, / I always make time to [[C: HÀNH ĐỘNG ĐỜI THẬT]]. // What I appreciate most about it is that / it not only helps me unwind and recharge my batteries, / but also [[D: LỢI ÍCH B2]].`}
                dark
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setP1HotOnly(false)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    !p1HotOnly ? 'bg-indigo-500 text-white' : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  Đủ trọn bộ 22 chủ đề
                </button>
                <button
                  onClick={() => setP1HotOnly(true)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    p1HotOnly ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5" /> Focus 9 Đề HOT T12/2026
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setP1Mode('cards')}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    p1Mode === 'cards' ? 'bg-white text-slate-950' : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" /> Thẻ đầy đủ (tô biến số)
                </button>
                <button
                  onClick={() => setP1Mode('matrix')}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    p1Mode === 'matrix' ? 'bg-white text-slate-950' : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  <Table2 className="w-3.5 h-3.5" /> Bảng Ma Trận 4 Biến Số
                </button>
              </div>
            </div>
          </div>

          {/* MODE 1: MATRIX TABLE (ULTRA-FAST MEMORIZATION OF ONLY THE 4 SLOTS) */}
          {p1Mode === 'matrix' ? (
            <div className="rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-slate-700">
                      <th className="p-3 font-extrabold">Chủ đề ({visibleP1.length})</th>
                      <th className="p-3 font-extrabold text-amber-900">[A] Chủ đề</th>
                      <th className="p-3 font-extrabold text-amber-900">[B] Chốt chính</th>
                      <th className="p-3 font-extrabold text-amber-900">[C] Hành động thật</th>
                      <th className="p-3 font-extrabold text-amber-900">[D] Lợi ích B2</th>
                      <th className="p-3 font-extrabold text-center">Loa</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {visibleP1.map((item) => {
                      const fullTpl = buildP1Template(item, p1Opener)
                      return (
                        <tr key={item.id} className="hover:bg-amber-50/40 align-top">
                          <td className="p-3 font-bold text-slate-900 min-w-[160px]">
                            <div>{item.topicVi}</div>
                            {item.hotDec2026 && (
                              <span className="inline-block mt-1 text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                                🔥 HOT T12
                              </span>
                            )}
                          </td>
                          <td className="p-3 font-mono text-amber-950">{fillProfile(item.slotA, profile)}</td>
                          <td className="p-3 text-slate-800">{fillProfile(item.slotB, profile)}</td>
                          <td className="p-3 text-slate-800">{fillProfile(item.slotC, profile)}</td>
                          <td className="p-3 text-slate-800">{fillProfile(item.slotD, profile)}</td>
                          <td className="p-3 text-center">
                            <button
                              onClick={() => speakSample(fullTpl)}
                              className="p-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 cursor-pointer"
                              title="Nghe trọn bài B2+"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            /* MODE 2: FULL CARDS WITH HIGHLIGHTED VARIABLE SLOTS */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleP1.map((item) => {
                const tpl = fillProfile(buildP1Template(item, p1Opener), profile)
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl bg-white border p-5 shadow-xs space-y-2.5 ${
                      item.hotDec2026 ? 'border-amber-300 ring-1 ring-amber-100' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                            {item.group}
                          </span>
                          {item.hotDec2026 && (
                            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                              🔥 HOT T12
                            </span>
                          )}
                          {item.isPast && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                              Thì Quá khứ
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm sm:text-base font-extrabold text-slate-900">{item.topicVi}</h3>
                        <p className="text-[11px] text-slate-500">{item.examQuestions}</p>
                      </div>
                      <button
                        onClick={() => speakSample(tpl)}
                        className="shrink-0 p-2 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 cursor-pointer"
                        title="Nghe phát âm mẫu B2+"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    {hideSamples ? (
                      <div className="rounded-xl bg-slate-100 p-4 text-xs text-slate-500 italic text-center">
                        Đang ẩn bài mẫu — Nhớ 4 biến số [A, B, C, D], bấm Timer 30s và đọc vào khung!
                      </div>
                    ) : (
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50/80 rounded-xl p-3.5 border border-slate-200/70">
                        <FormulaText text={tpl} />
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* SECTION 3: PART 2 & 3 PICTURES */}
      {section === 'pics' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
              8 Đề Tranh HOT Tháng 12/2026 (Phần tô vàng là biến số đổi theo ảnh!)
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
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                      selectedPicId === pic.id ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-700'
                    }`}
                  >
                    {pic.part}
                  </span>
                  <span
                    className={`text-[10px] font-bold ${selectedPicId === pic.id ? 'text-amber-300' : 'text-amber-600'}`}
                  >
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
                {activePic.part} · 45s/câu · Chuẩn B2+
              </span>
            </div>

            {[
              { label: 'Q1 (1 Khung B2+ cố định — chỉ thay biến số nhìn thấy trong tranh)', prompt: activePic.q1Prompt, tpl: activePic.q1Template },
              { label: 'Q2 (1 Khung B2+ cố định — kéo về Vũ trụ chuyện của bạn)', prompt: activePic.q2Prompt, tpl: activePic.q2Template },
              { label: 'Q3 (Khung B2+ dùng chung cho cả Part 2 & Part 3!)', prompt: activePic.q3Prompt, tpl: activePic.q3Template },
            ].map((q) => {
              const filled = fillProfile(q.tpl, profile)
              return (
                <div key={q.label} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">
                      {q.label}
                    </span>
                    <button
                      onClick={() => speakSample(filled)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Nghe mẫu
                    </button>
                  </div>
                  <div className="text-sm font-bold text-slate-900">{q.prompt}</div>
                  {hideSamples ? (
                    <div className="text-xs italic text-slate-500 py-2">
                      Đang ẩn bài mẫu — Bấm Timer 45s và ráp biến số vào Khung B2+!
                    </div>
                  ) : (
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-white rounded-lg p-3.5 border border-slate-200/70">
                      <FormulaText text={filled} />
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* SECTION 4: PART 4 — ONE 120s B2-C1 FORMULA FOR ALL 10 GROUPS (29 PROMPTS) */}
      {section === 'p4' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
              10 Nhóm Đề Part 4 (1 Khung Cố Định 75% · Chữ vàng = Biến số)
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
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                      selectedP4Id === t.id
                        ? 'bg-white/20 text-white'
                        : t.chapter === 'work'
                        ? 'bg-indigo-50 text-indigo-700'
                        : 'bg-amber-50 text-amber-800'
                    }`}
                  >
                    {t.chapter === 'work' ? 'MẢNH 2: Công việc & APTIS' : 'MẢNH 3: Chuyến đi Vũng Tàu'}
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
              {/* 60-second scratchpad cheat box */}
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950">
                <div className="font-extrabold mb-1">📝 Nháp trong 60 giây chuẩn bị (chỉ cần ghi đúng 4 dòng biến số):</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-mono text-[11px]">
                  <div><strong>1. Chuyện:</strong> {fillProfile(activeP4.slotWhen, profile)} — {activeP4.chapter === 'work' ? 'Dự án + thi APTIS' : `Đi ${profile.favoritePlace}`}</div>
                  <div><strong>2. 3 Cảm xúc:</strong> {activeP4.slotFeelBefore} → {activeP4.slotFeelDuring} → {activeP4.slotFeelAfter}</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Bài nói B2–C1 (Chữ trắng = CỐ ĐỊNH 100% mọi đề · Tô vàng = Biến số)
              </span>
              <button
                onClick={() => speakSample(buildP4Template(activeP4))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Nghe đọc mẫu 120s
              </button>
            </div>

            {hideSamples ? (
              <div className="rounded-xl bg-slate-100 p-8 text-center text-sm text-slate-500 space-y-2">
                <p className="font-bold text-slate-700">Chế độ tự luyện đang bật</p>
                <p className="text-xs">
                  Bấm <strong>P4 Prep (60s)</strong> nhìn hộp nháp phía trên, sau đó bấm <strong>P4 Nói (120s)</strong> và ghép vào Khung Cố Định!
                </p>
              </div>
            ) : (
              <div className="rounded-xl bg-slate-900 text-slate-100 p-5 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                <FormulaText text={fillProfile(buildP4Template(activeP4), profile)} dark />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
