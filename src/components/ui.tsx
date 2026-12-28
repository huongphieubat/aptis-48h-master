import React, { useEffect, useRef, useState } from 'react'
import { Mic, Square, Volume2 } from 'lucide-react'
import { PHOTOS, type Line, type PhotoId } from '../data/tests'
import { makeUtterance } from '../lib/speech'

export const Card: React.FC<React.PropsWithChildren<{ title?: string; note?: string }>> = ({ title, note, children }) => (
  <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
    {title && <h2 className="text-lg font-bold text-slate-900">{title}</h2>}
    {note && <p className="mt-1 text-sm text-slate-600">{note}</p>}
    <div className={title ? 'mt-4' : ''}>{children}</div>
  </section>
)

export const Btn: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { tone?: 'main' | 'plain' | 'on' }> = ({ tone = 'plain', className = '', ...p }) => (
  <button
    type="button"
    {...p}
    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 ${
      tone === 'main' ? 'bg-indigo-600 text-white hover:bg-indigo-700' : tone === 'on' ? 'bg-slate-900 text-white' : 'border border-slate-300 bg-white text-slate-800 hover:border-indigo-400'
    } ${className}`}
  />
)

/** **đậm** là phần học thuộc; [ngoặc] là ô phải thay. */
export const Frame: React.FC<{ text: string }> = ({ text }) => (
  <div className="whitespace-pre-line leading-relaxed text-slate-700">
    {text.split(/(\*\*[^*]+\*\*|\[[^\]]+\])/g).map((s, i) =>
      s.startsWith('**') ? <strong key={i} className="font-bold text-indigo-900">{s.slice(2, -2)}</strong>
      : s.startsWith('[') ? <span key={i} className="rounded bg-amber-100 px-1 text-amber-950">{s.slice(1, -1)}</span>
      : <span key={i}>{s}</span>)}
  </div>
)

export const Photo: React.FC<{ ids: readonly PhotoId[] }> = ({ ids }) => {
  const [bad, setBad] = useState<Record<string, boolean>>({})
  return (
    <div className={`grid gap-3 ${ids.length > 1 ? 'sm:grid-cols-2' : 'max-w-xl'}`}>
      {ids.map((id, i) => {
        const [file, by, lic] = PHOTOS[id]
        const enc = encodeURIComponent(file)
        return (
          <figure key={id}>
            {bad[id] ? <div className="grid aspect-[3/2] place-items-center rounded-xl bg-slate-100 p-4 text-center text-sm text-slate-600">Không tải được ảnh. Kiểm tra mạng rồi mở lại trang.</div>
              : <img src={`https://commons.wikimedia.org/wiki/Special:FilePath/${enc}?width=800`} alt={`Ảnh ${i + 1} để tập mô tả`} onError={() => setBad((b) => ({ ...b, [id]: true }))} className="aspect-[3/2] w-full rounded-xl bg-slate-100 object-cover" />}
            <figcaption className="mt-1 text-xs text-slate-500">
              <a className="underline" href={`https://commons.wikimedia.org/wiki/File:${enc}`} target="_blank" rel="noreferrer">Ảnh: {by}, {lic}, Wikimedia Commons</a>
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}

/** Nút nghe, tối đa 2 lượt như bài thi. */
export const AudioButton: React.FC<{ lines: Line[]; max?: number; rate?: number }> = ({ lines, max = 2, rate = 1 }) => {
  const [used, setUsed] = useState(0)
  const [on, setOn] = useState(false)
  useEffect(() => () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel() }, [])
  if (!('speechSynthesis' in window)) return <p className="text-sm text-rose-700">Trình duyệt này không đọc được bài nghe. Hãy dùng Edge hoặc Chrome.</p>
  const play = () => {
    window.speechSynthesis.cancel()
    setUsed((n) => n + 1)
    setOn(true)
    lines.forEach((l, i) => {
      const u = makeUtterance(l.text, rate, l.who)
      if (i === lines.length - 1) { u.onend = () => setOn(false); u.onerror = () => setOn(false) }
      window.speechSynthesis.speak(u)
    })
  }
  return <Btn onClick={play} disabled={on || used >= max}><Volume2 className="h-4 w-4" />{on ? 'Đang đọc…' : used >= max ? 'Hết lượt nghe' : `Nghe (còn ${max - used} lượt)`}</Btn>
}

interface SpeechRec { lang: string; continuous: boolean; interimResults: boolean; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onerror: ((e: { error?: string }) => void) | null; onend: (() => void) | null; start(): void; stop(): void }
const RecClass = () => (window as unknown as Record<string, (new () => SpeechRec) | undefined>).SpeechRecognition ?? (window as unknown as Record<string, (new () => SpeechRec) | undefined>).webkitSpeechRecognition

const micError = (e: unknown): string => {
  const n = e instanceof DOMException ? e.name : ''
  if (n === 'NotAllowedError') return 'Trình duyệt đang chặn micro. Bấm biểu tượng ổ khóa bên trái thanh địa chỉ, đổi Micro thành Cho phép, rồi tải lại trang. Nếu vẫn chặn, vào Cài đặt Windows, Quyền riêng tư, Micro và bật cho trình duyệt.'
  if (n === 'NotFoundError') return 'Máy không thấy micro nào. Cắm tai nghe có micro rồi thử lại.'
  if (n === 'NotReadableError') return 'Micro đang bị ứng dụng khác dùng (Zoom, Teams, Zalo). Tắt ứng dụng đó rồi thử lại.'
  return 'Trình duyệt không mở được micro. Mở trang bằng Edge hoặc Chrome, không mở từ trong Facebook hay Zalo.'
}
const SILENT = 'Micro đã mở nhưng không thu được tiếng. Kiểm tra nút tắt tiếng trên tai nghe, và chọn đúng micro trong Cài đặt Windows, Âm thanh, Đầu vào.'

interface Capture { stop: () => void }
/** Ghi âm và đo mức tiếng. onEnd nhận bản ghi và mức lớn nhất (0 đến 1). */
async function capture(onEnd: (url: string, peak: number) => void, onLevel: (v: number) => void): Promise<Capture> {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('no media')
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  const ctx = new AudioContext()
  void ctx.resume()
  const an = ctx.createAnalyser()
  an.fftSize = 1024
  ctx.createMediaStreamSource(stream).connect(an)
  const buf = new Float32Array(an.fftSize)
  let peak = 0
  const timer = window.setInterval(() => {
    an.getFloatTimeDomainData(buf)
    const v = buf.reduce((m, x) => Math.max(m, Math.abs(x)), 0)
    peak = Math.max(peak, v)
    onLevel(v)
  }, 100)
  const r = new MediaRecorder(stream)
  const chunks: Blob[] = []
  r.ondataavailable = (e) => chunks.push(e.data)
  r.onstop = () => {
    window.clearInterval(timer)
    stream.getTracks().forEach((t) => t.stop())
    void ctx.close()
    onEnd(URL.createObjectURL(new Blob(chunks, { type: r.mimeType })), peak)
  }
  r.start()
  return { stop: () => { if (r.state !== 'inactive') r.stop() } }
}

const Level: React.FC<{ v: number }> = ({ v }) => (
  <div className="h-3 w-40 overflow-hidden rounded-full bg-slate-200" aria-hidden="true"><div className="h-full bg-emerald-600" style={{ width: `${Math.min(100, Math.round(v * 250))}%` }} /></div>
)

/** Thử micro 4 giây trước khi luyện Nói. */
export const MicTest: React.FC = () => {
  const [on, setOn] = useState(false)
  const [level, setLevel] = useState(0)
  const [url, setUrl] = useState('')
  const [msg, setMsg] = useState('')
  const cap = useRef<Capture | null>(null)
  useEffect(() => () => cap.current?.stop(), [])
  const run = async () => {
    setMsg(''); setUrl('')
    try {
      cap.current = await capture((u, peak) => { setOn(false); setUrl(u); setMsg(peak < 0.02 ? SILENT : 'Micro hoạt động. Nghe lại để kiểm tra tiếng có rõ không.') }, setLevel)
      setOn(true)
      window.setTimeout(() => cap.current?.stop(), 4000)
    } catch (e) { setMsg(micError(e)) }
  }
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Btn onClick={() => void run()} disabled={on}><Mic className="h-4 w-4" />{on ? 'Hãy nói vài từ…' : 'Thử micro'}</Btn>
      {on && <Level v={level} />}
      {url && <audio controls src={url} className="h-10 max-w-full" />}
      {msg && <p className="w-full text-sm text-slate-800" role="status">{msg}</p>}
    </div>
  )
}

/** Đồng hồ chuẩn bị và nói, có ghi âm. Bản ghi chỉ nằm trong trang này. */
export const Recorder: React.FC<{ secs: number; prep?: number; transcribe: boolean; onDone: (transcript: string) => void }> = ({ secs, prep = 0, transcribe, onDone }) => {
  const [phase, setPhase] = useState<'idle' | 'ask' | 'prep' | 'talk' | 'done'>('idle')
  const [left, setLeft] = useState(0)
  const [url, setUrl] = useState('')
  const [err, setErr] = useState('')
  const [level, setLevel] = useState(0)
  const cap = useRef<Capture | null>(null)
  const sr = useRef<SpeechRec | null>(null)
  const talking = useRef(false)
  const alive = useRef(true)
  const past = useRef('')
  const heard = useRef('')
  const done = useRef(onDone)
  useEffect(() => { done.current = onDone })
  const stopAll = () => {
    talking.current = false
    cap.current?.stop()
    try { sr.current?.stop() } catch { /* đã dừng */ }
  }
  useEffect(() => { alive.current = true; return () => { alive.current = false; stopAll() } }, [])
  useEffect(() => () => { if (url) URL.revokeObjectURL(url) }, [url])

  /** Xin quyền micro trước khi đồng hồ chạy, để hộp hỏi quyền không ăn vào giờ nói. */
  const begin = async () => {
    setUrl(''); setErr(''); setPhase('ask')
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true })
      s.getTracks().forEach((t) => t.stop())
    } catch (e) { setErr(micError(e)) }
    if (!alive.current) return
    if (prep) { setLeft(prep); setPhase('prep') } else void talk()
  }
  const talk = async () => {
    past.current = ''; heard.current = ''
    try {
      const c = await capture((u, peak) => { if (!alive.current) return; setUrl(u); if (peak < 0.02) setErr(SILENT) }, setLevel)
      if (!alive.current) { c.stop(); return }
      cap.current = c
    } catch (e) { setErr(`${micError(e)} Đồng hồ vẫn chạy để anh tập nói.`) }
    talking.current = true
    const C = transcribe ? RecClass() : undefined
    sr.current = null
    if (C) {
      const s = new C()
      s.lang = 'en-GB'; s.continuous = true; s.interimResults = true
      s.onresult = (e) => { heard.current = Array.from(e.results).map((x) => x[0].transcript.trim()).join(' ') }
      s.onerror = (e) => { if (e.error && e.error !== 'no-speech' && e.error !== 'aborted') { talking.current = false; setErr('Dịch vụ nhận giọng nói của trình duyệt không chạy, nên không có bản chữ. Bản ghi âm vẫn nghe lại được.') } }
      // Trình duyệt tự ngắt khi có khoảng lặng: giữ phần đã nghe và mở lại.
      s.onend = () => { past.current = `${past.current} ${heard.current}`.trim(); heard.current = ''; if (talking.current) try { s.start() } catch { /* không mở lại được */ } }
      try { s.start(); sr.current = s } catch { /* trình duyệt từ chối */ }
    }
    setLeft(secs)
    setPhase('talk')
  }
  const finish = () => {
    stopAll()
    setPhase('done')
    window.setTimeout(() => { if (alive.current) done.current(`${past.current} ${heard.current}`.trim()) }, sr.current ? 2000 : 100)
  }
  useEffect(() => {
    if (phase !== 'prep' && phase !== 'talk') return
    const t = window.setTimeout(() => {
      if (left > 1) setLeft(left - 1)
      else if (phase === 'prep') { setPhase('ask'); void talk() }
      else finish()
    }, 1000)
    return () => window.clearTimeout(t)
  })

  return (
    <div className="flex flex-wrap items-center gap-3">
      {phase === 'idle' || phase === 'done' ? (
        <Btn tone="main" onClick={() => void begin()}><Mic className="h-4 w-4" />{phase === 'done' ? 'Nói lại' : prep ? `Bắt đầu: ${prep} giây chuẩn bị, ${secs} giây nói` : `Bắt đầu nói ${secs} giây`}</Btn>
      ) : phase === 'ask' ? <p className="text-sm text-slate-700" role="status">Đang mở micro. Nếu trình duyệt hỏi, chọn Cho phép.</p> : (
        <>
          <span className={`font-mono text-2xl font-bold tabular-nums ${phase === 'talk' ? 'text-rose-700' : 'text-amber-700'}`} role="timer">{left}s</span>
          <span className="text-sm text-slate-600">{phase === 'prep' ? 'Ghi ý chính ra giấy' : 'Đang nói'}</span>
          {phase === 'talk' && <Level v={level} />}
          {phase === 'prep' ? <Btn onClick={() => { setPhase('ask'); void talk() }}>Nói ngay</Btn> : <Btn onClick={finish}><Square className="h-4 w-4" />Dừng</Btn>}
        </>
      )}
      {url && phase === 'done' && <audio controls src={url} className="h-10 max-w-full" />}
      {err && <p className="w-full text-sm text-amber-900" role="alert">{err}</p>}
    </div>
  )
}
