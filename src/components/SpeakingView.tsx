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
  Layers,
  Tag,
} from 'lucide-react'
import {
  SPEAKING_MASTER_SKELETONS,
  SPEAKING_RESCUE_PHRASES,
  P1_SUPER_CLUSTERS,
  SPEAKING_P1_ALL_22,
  SPEAKING_PICTURE_DRILLS,
  P4_SUPER_PACKS,
  SPEAKING_P4_TOPICS,
  buildP1Template,
  buildP4Template,
  type P1ClusterId,
} from '../data/speakingData'
import {
  FormulaRenderer,
  CodebookLegend,
  stripFormulaMarkers,
} from './FormulaRenderer'
import { fillProfile, type UserProfile } from '../types'

interface SpeakingViewProps {
  profile: UserProfile
}

export const SpeakingView: React.FC<SpeakingViewProps> = ({ profile }) => {
  const [section, setSection] = useState<'rules' | 'p1' | 'pics' | 'p4'>('p1')
  const [p1Mode, setP1Mode] = useState<'cards' | 'matrix'>('cards')
  const [p1Filter, setP1Filter] = useState<'ALL' | 'HOT' | P1ClusterId>('ALL')
  const [p1Opener, setP1Opener] = useState<'When it comes to' | 'Speaking of' | 'Honestly, regarding'>('When it comes to')
  const [showCodeBadges, setShowCodeBadges] = useState(true)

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

  const visibleP1 = SPEAKING_P1_ALL_22.filter((item) => {
    if (p1Filter === 'ALL') return true
    if (p1Filter === 'HOT') return !!item.hotDec2026
    return item.clusterId === p1Filter
  })

  const clustersToDisplay = P1_SUPER_CLUSTERS.filter((cl) =>
    visibleP1.some((item) => item.clusterId === cl.id)
  )

  const progressPct = Math.round((secondsLeft / timerPreset) * 100)

  return (
    <div className="space-y-6">
      {/* Header + Sticky Exam Countdown Bar */}
      <section className="rounded-2xl bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 p-6 text-white shadow-md space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Award className="w-4 h-4" /> Hệ Mã Hóa Ngôn Ngữ Vạn Năng [T][C][V][B][E][W][D] · Chuẩn B2+
            </div>
            <h1 className="text-2xl font-extrabold">
              Speaking Part 1–4: Cùng 1 Bộ Ký Hiệu Logic Cho Mọi Đề (Kể Cả Đề Lạ!)
            </h1>
            <p className="text-sm text-indigo-100/90 leading-relaxed">
              Mỗi chữ cái là <strong>đúng tên vai trò ngữ pháp</strong>: <code className="text-sky-300">[T]</code> Chủ đề · <code className="text-violet-300">[C]</code> Mệnh đề chốt lõi (<em>Adj B2 + T + is/was + Bổ ngữ</em>) · <code className="text-emerald-300">[V]</code> Hành động · <code className="text-amber-300">[B]</code> Lợi ích B2 · <code className="text-rose-300">[E]</code> Cảm xúc · <code className="text-teal-300">[W]</code> Bối cảnh · <code className="text-orange-300">[D]</code> Đối lập.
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

        {/* Navigation + Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/15">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'rules', label: '1. 4 Công Thức Xương B2+' },
              { id: 'p1', label: '2. Part 1 (22 đề → 5 Siêu Cụm)' },
              { id: 'pics', label: '3. Part 2 & 3 (8 Tranh → 3 Cụm)' },
              { id: 'p4', label: '4. Part 4 (10 Đề → 2 Siêu Gói)' },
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

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowCodeBadges((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                showCodeBadges ? 'bg-sky-400 text-slate-950' : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              {showCodeBadges ? 'Đang hiện nhãn [T][C][V][B]' : 'Hiện nhãn [T][C][V][B]'}
            </button>
            <button
              onClick={() => setHideSamples((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-amber-300 cursor-pointer"
            >
              {hideSamples ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {hideSamples ? 'Đang ẩn bài mẫu' : 'Ẩn bài mẫu tự luyện'}
            </button>
          </div>
        </div>
      </section>

      {/* UNIVERSAL CODEBOOK LEGEND */}
      <CodebookLegend
        codes={section === 'p1' ? ['T', 'C', 'V', 'B'] : ['T', 'C', 'V', 'B', 'E', 'W', 'D']}
        compact={section === 'p1'}
      />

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
                  <FormulaRenderer text={fillProfile(r.fixedSkeleton, profile)} dark showCodeBadges={showCodeBadges} />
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
              4 Công Thức Ứng Biến Nhanh Chuẩn B2+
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

      {/* SECTION 2: PART 1 — 22 TOPICS COMPRESSED INTO 5 SUPER-CLUSTERS */}
      {section === 'p1' && (
        <div className="space-y-5">
          {/* Pinned Master Equation Box */}
          <div className="rounded-2xl bg-slate-900 text-white p-5 shadow-md space-y-3 border border-indigo-500/30">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Mic className="w-4 h-4 text-amber-300" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  PHƯƠNG TRÌNH PART 1 B2+ DUY NHẤT: [T] → [C] → [V] → [B]
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-slate-300">Đổi đầu câu trong 1 ca thi:</span>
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
              <FormulaRenderer
                text={`${p1Opener} [[T:Từ khóa đề (N / V-ing)]], / I would say that [[C:Adj B2 + Chủ ngữ chứa T + is/was + Bổ ngữ B2]], / which is something I genuinely value in my daily life. // Even though I have a pretty hectic schedule as ${profile.job} in ${profile.city}, / I always make time to [[V:V1 hành động chung của cụm]]. // What I appreciate most about it is that / it not only helps me unwind and recharge my batteries, / but also [[B:V-s/es lợi ích chung của cụm]].`}
                dark
                showCodeBadges={showCodeBadges}
              />
            </div>

            {/* Filter by Super-Cluster or HOT */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  onClick={() => setP1Filter('ALL')}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    p1Filter === 'ALL' ? 'bg-indigo-500 text-white' : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  Cả 5 Cụm (22 đề)
                </button>
                <button
                  onClick={() => setP1Filter('HOT')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    p1Filter === 'HOT' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5" /> 9 Đề HOT T12
                </button>
                {P1_SUPER_CLUSTERS.map((cl) => (
                  <button
                    key={cl.id}
                    onClick={() => setP1Filter(cl.id)}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                      p1Filter === cl.id ? 'bg-emerald-400 text-slate-950' : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    Cụm {cl.id.slice(1)} ({SPEAKING_P1_ALL_22.filter((x) => x.clusterId === cl.id).length})
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setP1Mode('cards')}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    p1Mode === 'cards' ? 'bg-white text-slate-950' : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" /> Gom theo Siêu Cụm
                </button>
                <button
                  onClick={() => setP1Mode('matrix')}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    p1Mode === 'matrix' ? 'bg-white text-slate-950' : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  <Table2 className="w-3.5 h-3.5" /> Bảng Ma Trận [T][C][V][B]
                </button>
              </div>
            </div>
          </div>

          {/* MODE 1: MATRIX TABLE */}
          {p1Mode === 'matrix' ? (
            <div className="rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-slate-700">
                      <th className="p-3 font-extrabold">Siêu Cụm & Chủ đề ({visibleP1.length})</th>
                      <th className="p-3 font-extrabold text-sky-800">[T] Topic</th>
                      <th className="p-3 font-extrabold text-violet-800">[C] Core (Adj+T + is/was)</th>
                      <th className="p-3 font-extrabold text-emerald-800">[V] Verb (Chung cụm!)</th>
                      <th className="p-3 font-extrabold text-amber-800">[B] Benefit (Chung cụm!)</th>
                      <th className="p-3 font-extrabold text-center">Loa</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {visibleP1.map((item) => {
                      const fullTpl = buildP1Template(item, p1Opener)
                      return (
                        <tr key={item.id} className="hover:bg-slate-50 align-top">
                          <td className="p-3 font-bold text-slate-900 min-w-[160px]">
                            <span className="inline-block text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 mr-1">
                              Cụm {item.clusterId.slice(1)}
                            </span>
                            {item.hotDec2026 && (
                              <span className="inline-block text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                                🔥 HOT
                              </span>
                            )}
                            <div className="mt-1">{item.topicVi}</div>
                          </td>
                          <td className="p-3 font-mono text-sky-950 bg-sky-50/30">{fillProfile(item.slotT, profile)}</td>
                          <td className="p-3 text-violet-950 bg-violet-50/20">{fillProfile(item.slotC, profile)}</td>
                          <td className="p-3 text-emerald-950 bg-emerald-50/30">{fillProfile(item.slotV, profile)}</td>
                          <td className="p-3 text-amber-950 bg-amber-50/30">{fillProfile(item.slotB, profile)}</td>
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
            /* MODE 2: GROUPED BY 5 SUPER-CLUSTERS */
            <div className="space-y-6">
              {clustersToDisplay.map((cluster) => {
                const items = visibleP1.filter((i) => i.clusterId === cluster.id)
                return (
                  <div key={cluster.id} className="space-y-3">
                    <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-4 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-extrabold">
                            {cluster.badge}
                          </span>
                          <h2 className="text-base font-extrabold text-emerald-950">{cluster.title}</h2>
                        </div>
                        <span className="text-[11px] font-semibold text-emerald-800">
                          [V] & [B] dùng CHUNG Y HỆT · [C] chung 1 cấu trúc [Adj+T + is/was]!
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cluster.sharedVocabPack.map((phrase) => (
                          <span
                            key={phrase}
                            className="text-xs font-mono bg-white border border-emerald-200 text-emerald-950 px-2.5 py-1 rounded-lg"
                          >
                            ★ {fillProfile(phrase, profile)}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {items.map((item) => {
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
                                  {item.hotDec2026 && (
                                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                                      🔥 HOT T12
                                    </span>
                                  )}
                                  {item.isPast && (
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                                      Thì Quá khứ (was / managed to)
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
                                Đang ẩn bài mẫu — Rút [T] → dựng [C: Adj+T + is] → cắm [V] & [B] của {cluster.badge}!
                              </div>
                            ) : (
                              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50/80 rounded-xl p-3.5 border border-slate-200/70">
                                <FormulaRenderer text={tpl} showCodeBadges={showCodeBadges} />
                              </p>
                            )}
                          </div>
                        )
                      })}
                    </div>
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
              8 Đề Tranh HOT T12 → 3 Cụm · Cùng Mã [T][C][V][B][E][W][D]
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
                <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                      selectedPicId === pic.id ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-800'
                    }`}
                  >
                    {pic.part} · {pic.clusterTag}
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
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-indigo-600" />
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">{activePic.title}</h2>
                  <span className="text-xs font-semibold text-emerald-700">{activePic.clusterTag}</span>
                </div>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900">
                {activePic.part} · 45s/câu · Chuẩn B2+
              </span>
            </div>

            {[
              { label: 'Q1 (Khung B2+ cố định — mã [T][V][W][E][D])', prompt: activePic.q1Prompt, tpl: activePic.q1Template },
              { label: 'Q2 (Khung B2+ cố định — mã [T][C][V][W][E])', prompt: activePic.q2Prompt, tpl: activePic.q2Template },
              { label: 'Q3 (1 Khung [T] → [B] → [B] dùng CHUNG cho cả Part 2 & Part 3!)', prompt: activePic.q3Prompt, tpl: activePic.q3Template },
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
                      Đang ẩn bài mẫu — Bấm Timer 45s và ráp đúng mã vào Khung B2+!
                    </div>
                  ) : (
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-white rounded-lg p-3.5 border border-slate-200/70">
                      <FormulaRenderer text={filled} showCodeBadges={showCodeBadges} />
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* SECTION 4: PART 4 — 2 SUPER-PACKS */}
      {section === 'p4' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {P4_SUPER_PACKS.map((pack) => (
              <div
                key={pack.chapter}
                className={`rounded-2xl border p-4 space-y-2 ${
                  pack.chapter === 'work'
                    ? 'bg-indigo-50/70 border-indigo-200'
                    : 'bg-amber-50/70 border-amber-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Layers className={`w-4 h-4 ${pack.chapter === 'work' ? 'text-indigo-700' : 'text-amber-700'}`} />
                  <h3 className="text-sm font-extrabold text-slate-900">{pack.title}</h3>
                </div>
                <p className="text-[11px] text-slate-600">{pack.coversCount}</p>
                <div className="flex flex-wrap gap-1.5">
                  {pack.sharedVocab.map((v) => (
                    <span key={v} className="text-[11px] font-mono bg-white border border-slate-200 px-2 py-1 rounded-lg text-slate-800">
                      ★ {fillProfile(v, profile)}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
                10 Nhóm Đề Part 4 (Gói 1: #1–6 · Gói 2: #7–10)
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
                      {t.chapter === 'work' ? 'SIÊU GÓI 1: Dự án & APTIS' : 'SIÊU GÓI 2: Chuyến đi Vũng Tàu'}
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
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950">
                  <div className="font-extrabold mb-1">📝 Nháp trong 60 giây chuẩn bị (chỉ ghi theo mã [W] [C] [E]):</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-mono text-[11px]">
                    <div><strong>[W]+[C]:</strong> {activeP4.chapter === 'work' ? 'Gói 1 — Dự án + APTIS B2' : `Gói 2 — Chuyến đi ${profile.favoritePlace}`}</div>
                    <div><strong>[E1→E2→E3]:</strong> {activeP4.slotFeelBefore} → {activeP4.slotFeelDuring} → {activeP4.slotFeelAfter}</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Bài nói B2–C1 · Mã hóa [T][W][C][V] → [E] → [T][B]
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
                  <FormulaRenderer
                    text={fillProfile(buildP4Template(activeP4), profile)}
                    dark
                    showCodeBadges={showCodeBadges}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
