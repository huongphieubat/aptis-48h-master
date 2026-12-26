import React, { useState, useEffect, useRef } from 'react'
import {
  Headphones,
  BatteryCharging,
  Volume2,
  Square,
  RotateCcw,
  AlertCircle,
  Layers,
  ShieldAlert,
  Play,
  CheckCircle2,
  XCircle,
  Wind,
} from 'lucide-react'
import {
  BRAIN_BATTERY_PROTOCOL,
  LISTENING_CLUSTERS,
  PART1_SIX_TRAPS,
  Q15_SIGNALS,
  P1_DRILLS,
  P2_DRILL_SETS,
  P3_DRILL_SETS,
  P4_DRILL_SETS,
} from '../data/listeningData'

type SubTab = 'battery' | 'clusters' | 'unseen' | 'lab'

export const ListeningRescueView: React.FC = () => {
  const [subTab, setSubTab] = useState<SubTab>('battery')
  const [activeCluster, setActiveCluster] = useState(LISTENING_CLUSTERS[0].id)
  const [flippedCard, setFlippedCard] = useState<Record<string, boolean>>({})

  // TTS Lab state
  const [labPart, setLabPart] = useState<'p1' | 'p2' | 'p3' | 'p4'>('p1')
  const [speechRate, setSpeechRate] = useState<number>(1.0)
  const [playCounts, setPlayCounts] = useState<Record<string, number>>({})
  const [playingKey, setPlayingKey] = useState<string | null>(null)
  const [breatheSeconds, setBreatheSeconds] = useState<number>(0)

  // Answers state
  const [p1Ans, setP1Ans] = useState<Record<string, number>>({})
  const [p1Checked, setP1Checked] = useState(false)

  const [p2Ans, setP2Ans] = useState<Record<string, string>>({})
  const [p2Checked, setP2Checked] = useState(false)

  const [p3Ans, setP3Ans] = useState<Record<string, 'Man' | 'Woman' | 'Both'>>({})
  const [p3Checked, setP3Checked] = useState(false)

  const [p4Ans, setP4Ans] = useState<Record<string, number>>({})
  const [p4Checked, setP4Checked] = useState(false)

  const breatheRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel()
      if (breatheRef.current) window.clearInterval(breatheRef.current)
    }
  }, [])

  const startBrainReset = () => {
    if (breatheRef.current) window.clearInterval(breatheRef.current)
    setBreatheSeconds(5)
    breatheRef.current = window.setInterval(() => {
      setBreatheSeconds((prev) => {
        if (prev <= 1) {
          if (breatheRef.current) window.clearInterval(breatheRef.current)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const stopAudio = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    setPlayingKey(null)
  }

  const speakSingle = (key: string, text: string, pitch = 1.0, ignoreLimit = false) => {
    if (!('speechSynthesis' in window)) {
      alert('Trình duyệt của bạn không hỗ trợ đọc âm thanh Web Speech API.')
      return
    }
    const used = playCounts[key] || 0
    if (!ignoreLimit && used >= 2) return

    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'en-GB'
    utter.rate = speechRate
    utter.pitch = pitch
    const voices = window.speechSynthesis.getVoices()
    const enVoice =
      voices.find((v) => v.lang.startsWith('en-GB')) ||
      voices.find((v) => v.lang.startsWith('en-AU')) ||
      voices.find((v) => v.lang.startsWith('en'))
    if (enVoice) utter.voice = enVoice

    utter.onstart = () => setPlayingKey(key)
    utter.onend = () => setPlayingKey(null)
    utter.onerror = () => setPlayingKey(null)

    if (!ignoreLimit) {
      setPlayCounts((prev) => ({ ...prev, [key]: used + 1 }))
    }
    window.speechSynthesis.speak(utter)
  }

  const speakDialogue = (key: string, lines: { speaker: 'Man' | 'Woman'; text: string }[]) => {
    if (!('speechSynthesis' in window)) return
    const used = playCounts[key] || 0
    if (used >= 2) return

    window.speechSynthesis.cancel()
    setPlayCounts((prev) => ({ ...prev, [key]: used + 1 }))
    setPlayingKey(key)

    const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith('en'))
    const femaleVoice =
      voices.find((v) => /female|samantha|karen|victoria|google uk english female/i.test(v.name)) || voices[0]
    const maleVoice =
      voices.find((v) => /male|daniel|alex|google uk english male/i.test(v.name)) || voices[1] || voices[0]

    lines.forEach((line, idx) => {
      const utter = new SpeechSynthesisUtterance(line.text)
      utter.lang = 'en-GB'
      utter.rate = speechRate
      utter.pitch = line.speaker === 'Woman' ? 1.15 : 0.85
      if (line.speaker === 'Woman' && femaleVoice) utter.voice = femaleVoice
      if (line.speaker === 'Man' && maleVoice) utter.voice = maleVoice
      if (idx === lines.length - 1) {
        utter.onend = () => setPlayingKey(null)
      }
      window.speechSynthesis.speak(utter)
    })
  }

  const resetAllPlays = () => {
    stopAudio()
    setPlayCounts({})
  }

  const clusterObj = LISTENING_CLUSTERS.find((c) => c.id === activeCluster)!

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-2xl bg-gradient-to-r from-amber-950 via-slate-900 to-indigo-950 p-6 text-white shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Headphones className="w-4 h-4" /> Hệ thống Cứu Cánh Listening Đặc Biệt
            </div>
            <h1 className="text-2xl font-extrabold">
              Giải Bài Toán “Đuối Tập Trung Sau 5–10 Phút” & Đối Phó Mọi Đề Nghe
            </h1>
            <p className="text-sm text-slate-200 leading-relaxed">
              Bí quyết cốt lõi của APTIS Listening: <strong>Bạn làm chủ nút Play (2 lần/câu)</strong> — audio KHÔNG chạy liên tục! Tận dụng quy tắc <strong>1 lượt nghe cho câu dễ</strong> + <strong>nghỉ Reset não 5 giây</strong> giữa 4 chặng, gom đề tủ T12/2026 vào 4 cụm logic và nắm bộ công cụ bắt bẫy cho đề lạ.
            </p>
          </div>
          <button
            onClick={startBrainReset}
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 px-4 py-2.5 text-sm font-extrabold transition cursor-pointer"
          >
            <Wind className="w-4 h-4" />
            {breatheSeconds > 0 ? `Hít sâu thả lỏng... ${breatheSeconds}s` : 'Reset não 5 giây'}
          </button>
        </div>

        {/* Sub-navigation */}
        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { id: 'battery', label: '1. Chiến thuật Pin Não 40p', icon: BatteryCharging },
            { id: 'clusters', label: '2. 4 Cụm Đề Tủ T12 + Flashcard', icon: Layers },
            { id: 'unseen', label: '3. Đối Phó Đề Lạ (6 Bẫy + Tín Hiệu)', icon: ShieldAlert },
            { id: 'lab', label: '4. Phòng Luyện Audio Micro-Sprint', icon: Volume2 },
          ].map((t) => {
            const Icon = t.icon
            return (
              <button
                key={t.id}
                onClick={() => setSubTab(t.id as SubTab)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  subTab === t.id
                    ? 'bg-white text-slate-950 shadow'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                <Icon className="w-4 h-4" /> {t.label}
              </button>
            )
          })}
        </div>
      </section>

      {/* SUBTAB 1: BRAIN BATTERY PROTOCOL */}
      {subTab === 'battery' && (
        <div className="space-y-5">
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5">
            <h2 className="text-base font-extrabold text-amber-950 mb-2">
              Tại sao bạn đuối sau 5–10 phút — và cách đảo ngược ngay lập tức?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm text-amber-950/90">
              <div className="bg-white rounded-xl p-3.5 border border-amber-200/80">
                <div className="font-bold text-rose-700 mb-1">❌ Sai lầm gây sập pin não</div>
                Cố dịch 100% từng từ ở Q1–Q13 và câu nào cũng bấm nghe lại đủ 2 lần dù đã biết đáp án → mới phút thứ 12 não đã kiệt sức trước khi tới Q14–Q17!
              </div>
              <div className="bg-white rounded-xl p-3.5 border border-amber-200/80">
                <div className="font-bold text-emerald-700 mb-1">✅ Quy tắc 1 Lượt Play (Q1–Q13)</div>
                Lượt 1 chỉ săn từ khóa câu hỏi + từ chuyển ý (<code>but / actually / instead</code>). Nếu chắc 90–100% → <strong>KHÔNG bấm lượt 2</strong>! Dồn toàn bộ lượt 2 cho Q14, Q15, Q16–17.
              </div>
              <div className="bg-white rounded-xl p-3.5 border border-amber-200/80">
                <div className="font-bold text-indigo-700 mb-1">✅ Chia 40 phút = 4 Micro-Sprint</div>
                Mỗi chặng chỉ tập trung cao độ đúng <strong>5–7 phút</strong>, sau đó dừng 5–10 giây nhắm mắt, thở ra chậm rồi mới bấm Play chặng tiếp theo.
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BRAIN_BATTERY_PROTOCOL.map((step, i) => (
              <div
                key={step.phase}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-800">
                    {step.phase}
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-700">{step.energy}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{step.range}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{step.strategy}</p>
                {i === 2 && (
                  <div className="text-xs font-semibold text-amber-800 bg-amber-50 px-3 py-1.5 rounded-lg">
                    Mục tiêu điểm an toàn: Q1–13 (10–12/13) + Q14 (3–4/4) + Q15 (2–3/4) + Q16–17 (2–3/4) = 36–44/50 (chắc B2/C1!).
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 2: 4 LOGICAL CLUSTERS + FLASHCARDS */}
      {subTab === 'clusters' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {LISTENING_CLUSTERS.map((cl) => (
              <button
                key={cl.id}
                onClick={() => setActiveCluster(cl.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  activeCluster === cl.id
                    ? 'bg-indigo-600 text-white shadow'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-indigo-300'
                }`}
              >
                {cl.name}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">{clusterObj.name}</h2>
              <p className="text-xs text-slate-500">{clusterObj.tagline}</p>
            </div>

            <div className="space-y-4">
              {clusterObj.topics.map((topic) => (
                <div
                  key={topic.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900">{topic.title}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
                        {topic.part}
                      </span>
                      {topic.hotDate && (
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                          🔥 {topic.hotDate}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-slate-800 bg-white rounded-lg p-3 border border-slate-200/70">
                    <strong className="text-indigo-700">Mỏ neo ghi nhớ (1 câu chốt):</strong> {topic.memoryHook}
                  </p>

                  {/* Paraphrase Flashcards */}
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Flashcard Paraphrase (Bấm thẻ để lật giữa Audio nói ↔ Đáp án màn hình)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {topic.paraphrases.map((pair, idx) => {
                        const cardKey = `${topic.title}-${idx}`
                        const isFlipped = !!flippedCard[cardKey]
                        return (
                          <button
                            key={cardKey}
                            onClick={() =>
                              setFlippedCard((prev) => ({ ...prev, [cardKey]: !prev[cardKey] }))
                            }
                            className={`text-left rounded-xl p-3 border transition cursor-pointer min-h-[82px] flex flex-col justify-between ${
                              isFlipped
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-400'
                            }`}
                          >
                            <span className={`text-[10px] font-bold uppercase ${isFlipped ? 'text-amber-300' : 'text-slate-400'}`}>
                              {isFlipped ? 'Đáp án trên màn hình' : 'Tai nghe thấy (Audio)'}
                            </span>
                            <span className="text-xs sm:text-sm font-semibold mt-1">
                              {isFlipped ? pair.option : `“${pair.spoken}”`}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="flex items-start gap-2 text-xs text-rose-800 bg-rose-50 border border-rose-100 rounded-lg px-3 py-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                    <span>
                      <strong>Bẫy hay gặp:</strong> {topic.trapWarning}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: ANTI-BLINDSIDE TOOLKIT (UNSEEN QUESTIONS) */}
      {subTab === 'unseen' && (
        <div className="space-y-6">
          {/* 6 Traps Part 1 */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                A. 6 Bẫy Kinh Điển Ở Part 1 (Q1–Q13) — Cứu Cánh Cho Đề Mới Toanh
              </h2>
              <p className="text-xs text-slate-500">
                13 câu đầu hay đổi đề nhất, nhưng 90% đều gài đúng 6 kiểu bẫy này. Nhận ra bẫy = chọn đúng ngay lượt 1!
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {PART1_SIX_TRAPS.map((item) => (
                <div key={item.trap} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                  <div className="text-sm font-extrabold text-indigo-900">{item.trap}</div>
                  <p className="text-xs font-mono text-slate-700 bg-white rounded-lg p-2 border border-slate-200/70">
                    {item.example}
                  </p>
                  <p className="text-xs text-slate-700">
                    <strong className="text-emerald-700">Quy tắc:</strong> {item.rule}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Q15 Signals */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                B. Bảng Tín Hiệu Bắt Sống Q15 (Man / Woman / Both) Không Cần Hiểu Hết Bài
              </h2>
              <p className="text-xs text-slate-500">
                Giây đầu tiên ghi ngay <strong>M</strong> hoặc <strong>W</strong> ra giấy nháp cho người cất tiếng trước. Sau đó chỉ nghe xem người thứ hai phản ứng bằng cụm nào dưới đây:
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Q15_SIGNALS.map((sig) => (
                <div
                  key={sig.verdict}
                  className={`rounded-xl border p-4 space-y-2 ${
                    sig.badgeColor === 'emerald'
                      ? 'bg-emerald-50/60 border-emerald-200'
                      : sig.badgeColor === 'rose'
                      ? 'bg-rose-50/60 border-rose-200'
                      : 'bg-amber-50/60 border-amber-200'
                  }`}
                >
                  <div className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                    {sig.verdict}
                  </div>
                  <ul className="space-y-1 text-xs font-mono text-slate-800">
                    {sig.phrases.map((p) => (
                      <li key={p}>• {p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Q14 & Q16-17 Unseen Formulas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-2">
              <h3 className="text-base font-extrabold text-indigo-900">
                C. Công thức 3 Bước Cho Q14 Đề Lạ (4 người – 6 ý)
              </h3>
              <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-700">
                <li><strong>20 giây trước khi bấm Play:</strong> đọc 6 ý, gạch ngay 2 ý nghe lệch tông hoặc quá vô lý → còn 4 ý.</li>
                <li><strong>Tự dịch nhanh 1 từ đồng nghĩa</strong> cho mỗi ý (vd: <em>saves money → cheaper / empty my wallet</em>).</li>
                <li><strong>Chờ từ bẻ lái:</strong> luôn nghe qua chữ <code>but / instead / actually / to be honest</code> rồi mới chốt.</li>
              </ol>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-2">
              <h3 className="text-base font-extrabold text-indigo-900">
                D. Quy Tắc “Cắt Đôi Độc Thoại” Cho Q16–17 Đề Lạ
              </h3>
              <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-700">
                <li><strong>Nửa đầu bài (20–25s đầu):</strong> luôn trả lời Câu 1 (lý do, sự việc, điểm bất ngờ).</li>
                <li><strong>Nửa sau bài (sau Overall / Personally / In general / However):</strong> luôn trả lời Câu 2 (thái độ, kết luận, lời khuyên).</li>
                <li><strong>Loại bẫy lặp chữ:</strong> đáp án nào nhại y nguyên 1 từ khóa trong bài nhưng sai thái độ (khen ↔ chê) thì 80% là bẫy!</li>
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 4: INTERACTIVE TTS MICRO-SPRINT AUDIO LAB */}
      {subTab === 'lab' && (
        <div className="space-y-5">
          {/* Audio Controls Bar */}
          <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'p1', label: 'Sprint 1: Part 1 (5 câu bẫy)' },
                { id: 'p2', label: 'Sprint 2: Q14 (The Place to Run)' },
                { id: 'p3', label: 'Sprint 3: Q15 (Urban Farming)' },
                { id: 'p4', label: 'Sprint 4: Q16–17 (Break & Remote)' },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    stopAudio()
                    setLabPart(p.id as 'p1' | 'p2' | 'p3' | 'p4')
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                    labPart === p.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Tốc độ:</span>
              {[0.85, 1.0, 1.15].map((r) => (
                <button
                  key={r}
                  onClick={() => setSpeechRate(r)}
                  className={`px-2 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer ${
                    speechRate === r ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {r}x
                </button>
              ))}
              {playingKey && (
                <button
                  onClick={stopAudio}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
                >
                  <Square className="w-3 h-3" /> Dừng
                </button>
              )}
              <button
                onClick={resetAllPlays}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                title="Đặt lại giới hạn 2 lượt nghe"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset lượt
              </button>
            </div>
          </div>

          {/* PART 1 DRILL */}
          {labPart === 'p1' && (
            <div className="space-y-4">
              {P1_DRILLS.map((item) => {
                const plays = playCounts[item.id] || 0
                const selected = p1Ans[item.id]
                const isCorrect = selected === item.correctIndex
                return (
                  <div key={item.id} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">{item.question}</h3>
                      <button
                        onClick={() => speakSingle(item.id, item.script)}
                        disabled={plays >= 2}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                          plays >= 2
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            : playingKey === item.id
                            ? 'bg-emerald-600 text-white'
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5" />
                        Nghe ({plays}/2 lượt)
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {item.options.map((opt, idx) => {
                        const chosen = selected === idx
                        let cls = 'border-slate-200 bg-slate-50 hover:border-indigo-400 text-slate-800'
                        if (p1Checked) {
                          if (idx === item.correctIndex) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold'
                          else if (chosen) cls = 'border-rose-400 bg-rose-50 text-rose-800'
                        } else if (chosen) {
                          cls = 'border-indigo-600 bg-indigo-50 text-indigo-900 font-bold'
                        }
                        return (
                          <button
                            key={opt}
                            onClick={() => !p1Checked && setP1Ans((prev) => ({ ...prev, [item.id]: idx }))}
                            className={`rounded-xl border px-3.5 py-2.5 text-left text-sm transition cursor-pointer ${cls}`}
                          >
                            {String.fromCharCode(65 + idx)}. {opt}
                          </button>
                        )
                      })}
                    </div>

                    {p1Checked && (
                      <div className={`rounded-xl p-3.5 text-xs space-y-1.5 ${isCorrect ? 'bg-emerald-50 border border-emerald-200' : 'bg-rose-50 border border-rose-200'}`}>
                        <div className="font-bold flex items-center gap-1.5">
                          {isCorrect ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <XCircle className="w-4 h-4 text-rose-600" />}
                          <span>{item.trapNote}</span>
                        </div>
                        <p className="text-slate-700 font-mono leading-relaxed">
                          <strong>Transcript:</strong> {item.script}
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setP1Checked(true)}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold cursor-pointer"
                >
                  Chấm điểm & Hiện Transcript tô bẫy
                </button>
                {p1Checked && (
                  <button
                    onClick={() => {
                      setP1Ans({})
                      setP1Checked(false)
                      resetAllPlays()
                    }}
                    className="px-4 py-2.5 rounded-xl bg-slate-200 text-slate-800 text-sm font-bold cursor-pointer"
                  >
                    Làm lại
                  </button>
                )}
              </div>
            </div>
          )}

          {/* PART 2 Q14 DRILL */}
          {labPart === 'p2' && (
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">{P2_DRILL_SETS[0].topic}</h3>
                <p className="text-xs text-slate-500">{P2_DRILL_SETS[0].instruction}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {P2_DRILL_SETS[0].speakers.map((sp) => {
                  const key = `p2-${sp.label}`
                  const plays = playCounts[key] || 0
                  const chosen = p2Ans[sp.label] || ''
                  const isOk = chosen === sp.correctOption
                  return (
                    <div key={sp.label} className="rounded-xl border border-slate-200 p-4 space-y-2.5 bg-slate-50/50">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 text-sm">{sp.label}</span>
                        <button
                          onClick={() =>
                            speakSingle(key, sp.script, sp.voiceHint === 'female' ? 1.12 : 0.88)
                          }
                          disabled={plays >= 2}
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                            plays >= 2 ? 'bg-slate-200 text-slate-400' : 'bg-indigo-600 text-white hover:bg-indigo-700'
                          }`}
                        >
                          <Play className="w-3.5 h-3.5" /> Nghe ({plays}/2)
                        </button>
                      </div>
                      <select
                        value={chosen}
                        disabled={p2Checked}
                        onChange={(e) => setP2Ans((prev) => ({ ...prev, [sp.label]: e.target.value }))}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium outline-none focus:border-indigo-500"
                      >
                        <option value="">-- Chọn địa điểm chạy phù hợp --</option>
                        {P2_DRILL_SETS[0].options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>

                      {p2Checked && (
                        <div className={`rounded-lg p-3 text-xs space-y-1 ${isOk ? 'bg-emerald-50 border border-emerald-200' : 'bg-rose-50 border border-rose-200'}`}>
                          <div className="font-bold">
                            {isOk ? '✅ Chính xác!' : `❌ Đáp án đúng: ${sp.correctOption}`}
                          </div>
                          <div>{sp.explanation}</div>
                          <div className="font-mono text-slate-700 pt-1">“{sp.script}”</div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setP2Checked(true)}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold cursor-pointer"
                >
                  Chấm Q14 & Xem Giải Thích Paraphrase
                </button>
                {p2Checked && (
                  <button
                    onClick={() => {
                      setP2Ans({})
                      setP2Checked(false)
                      resetAllPlays()
                    }}
                    className="px-4 py-2.5 rounded-xl bg-slate-200 text-slate-800 text-sm font-bold cursor-pointer"
                  >
                    Làm lại
                  </button>
                )}
              </div>
            </div>
          )}

          {/* PART 3 Q15 DRILL */}
          {labPart === 'p3' && (
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">{P3_DRILL_SETS[0].topic}</h3>
                  <p className="text-xs text-slate-500">{P3_DRILL_SETS[0].context}</p>
                </div>
                <button
                  onClick={() => speakDialogue('q15-urban', P3_DRILL_SETS[0].dialogue)}
                  disabled={(playCounts['q15-urban'] || 0) >= 2}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                    (playCounts['q15-urban'] || 0) >= 2
                      ? 'bg-slate-200 text-slate-400'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                >
                  <Play className="w-4 h-4" /> Phát hội thoại Nam/Nữ ({playCounts['q15-urban'] || 0}/2 lượt)
                </button>
              </div>

              <div className="space-y-2.5">
                {P3_DRILL_SETS[0].statements.map((st) => {
                  const chosen = p3Ans[st.id]
                  const isOk = chosen === st.answer
                  return (
                    <div key={st.id} className="rounded-xl border border-slate-200 p-3.5 bg-slate-50/50 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-800">{st.text}</span>
                        <div className="flex gap-1.5 shrink-0">
                          {(['Man', 'Woman', 'Both'] as const).map((opt) => (
                            <button
                              key={opt}
                              onClick={() => !p3Checked && setP3Ans((prev) => ({ ...prev, [st.id]: opt }))}
                              className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                                p3Checked && opt === st.answer
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : chosen === opt
                                  ? 'bg-indigo-600 text-white border-indigo-600'
                                  : 'bg-white text-slate-700 border-slate-300'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                      {p3Checked && (
                        <div className={`text-xs rounded-lg px-3 py-1.5 ${isOk ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                          <strong>{isOk ? '✅ Đúng!' : `❌ Đáp án: ${st.answer}`}</strong> — {st.explanation}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              {p3Checked && (
                <div className="rounded-xl bg-slate-900 text-slate-100 p-4 space-y-2 text-xs">
                  <div className="font-bold text-amber-300 uppercase">Transcript Hội Thoại</div>
                  {P3_DRILL_SETS[0].dialogue.map((line, i) => (
                    <p key={i}>
                      <strong className={line.speaker === 'Woman' ? 'text-pink-300' : 'text-sky-300'}>
                        {line.speaker}:
                      </strong>{' '}
                      {line.text}
                    </p>
                  ))}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => setP3Checked(true)}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold cursor-pointer"
                >
                  Chấm Q15 & Xem Transcript
                </button>
                {p3Checked && (
                  <button
                    onClick={() => {
                      setP3Ans({})
                      setP3Checked(false)
                      resetAllPlays()
                    }}
                    className="px-4 py-2.5 rounded-xl bg-slate-200 text-slate-800 text-sm font-bold cursor-pointer"
                  >
                    Làm lại
                  </button>
                )}
              </div>
            </div>
          )}

          {/* PART 4 Q16-17 DRILL */}
          {labPart === 'p4' && (
            <div className="space-y-4">
              {P4_DRILL_SETS.map((mono) => {
                const fullText = `${mono.scriptFirstHalf} ${mono.scriptSecondHalf}`
                const plays = playCounts[mono.id] || 0
                return (
                  <div key={mono.id} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-extrabold text-slate-900">{mono.topic}</h3>
                      <button
                        onClick={() => speakSingle(mono.id, fullText)}
                        disabled={plays >= 2}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                          plays >= 2 ? 'bg-slate-200 text-slate-400' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5" /> Nghe Độc Thoại ({plays}/2 lượt)
                      </button>
                    </div>

                    {[
                      { key: `${mono.id}-q1`, data: mono.q1 },
                      { key: `${mono.id}-q2`, data: mono.q2 },
                    ].map(({ key, data }) => {
                      const chosen = p4Ans[key]
                      return (
                        <div key={key} className="space-y-2">
                          <div className="text-sm font-bold text-slate-800">{data.question}</div>
                          <div className="space-y-1.5">
                            {data.options.map((opt, idx) => {
                              let cls = 'border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-400'
                              if (p4Checked) {
                                if (idx === data.correctIndex) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold'
                                else if (chosen === idx) cls = 'border-rose-400 bg-rose-50 text-rose-800'
                              } else if (chosen === idx) {
                                cls = 'border-indigo-600 bg-indigo-50 text-indigo-900 font-bold'
                              }
                              return (
                                <button
                                  key={opt}
                                  onClick={() => !p4Checked && setP4Ans((prev) => ({ ...prev, [key]: idx }))}
                                  className={`w-full text-left rounded-xl border px-3.5 py-2 text-xs sm:text-sm cursor-pointer ${cls}`}
                                >
                                  {String.fromCharCode(65 + idx)}. {opt}
                                </button>
                              )
                            })}
                          </div>
                          {p4Checked && (
                            <p className="text-xs text-indigo-900 bg-indigo-50 px-3 py-1.5 rounded-lg">
                              <strong>Giải thích:</strong> {data.explanation}
                            </p>
                          )}
                        </div>
                      )
                    })}

                    {p4Checked && (
                      <div className="rounded-xl bg-slate-900 text-slate-100 p-4 text-xs space-y-2">
                        <div className="font-bold text-amber-300 uppercase">
                          Transcript Cắt Đôi (Nửa đầu = Q1 · Nửa sau = Q2)
                        </div>
                        <p>
                          <span className="bg-amber-400/20 text-amber-200 px-1 rounded">Nửa đầu:</span>{' '}
                          {mono.scriptFirstHalf}
                        </p>
                        <p>
                          <span className="bg-emerald-400/20 text-emerald-200 px-1 rounded">Nửa sau:</span>{' '}
                          {mono.scriptSecondHalf}
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}

              <div className="flex gap-3">
                <button
                  onClick={() => setP4Checked(true)}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold cursor-pointer"
                >
                  Chấm Q16–17 & Xem Transcript Cắt Đôi
                </button>
                {p4Checked && (
                  <button
                    onClick={() => {
                      setP4Ans({})
                      setP4Checked(false)
                      resetAllPlays()
                    }}
                    className="px-4 py-2.5 rounded-xl bg-slate-200 text-slate-800 text-sm font-bold cursor-pointer"
                  >
                    Làm lại
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
