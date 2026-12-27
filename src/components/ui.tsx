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

interface SpeechRec { lang: string; continuous: boolean; interimResults: boolean; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onerror: (() => void) | null; start(): void; stop(): void }
const RecClass = () => (window as unknown as Record<string, (new () => SpeechRec) | undefined>).SpeechRecognition ?? (window as unknown as Record<string, (new () => SpeechRec) | undefined>).webkitSpeechRecognition

/** Đồng hồ chuẩn bị và nói, có ghi âm. Bản ghi chỉ nằm trong trang này. */
export const Recorder: React.FC<{ secs: number; prep?: number; transcribe: boolean; onDone: (transcript: string) => void }> = ({ secs, prep = 0, transcribe, onDone }) => {
  const [phase, setPhase] = useState<'idle' | 'prep' | 'talk' | 'done'>('idle')
  const [left, setLeft] = useState(0)
  const [url, setUrl] = useState('')
  const [err, setErr] = useState('')
  const rec = useRef<MediaRecorder | null>(null)
  const sr = useRef<SpeechRec | null>(null)
  const heard = useRef('')
  const done = useRef(onDone)
  useEffect(() => { done.current = onDone })
  const stopAll = () => {
    if (rec.current && rec.current.state !== 'inactive') rec.current.stop()
    try { sr.current?.stop() } catch { /* đã dừng */ }
  }
  useEffect(() => () => stopAll(), [])
  useEffect(() => () => { if (url) URL.revokeObjectURL(url) }, [url])

  const talk = async () => {
    heard.current = ''
    setErr('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const r = new MediaRecorder(stream)
      const chunks: Blob[] = []
      r.ondataavailable = (e) => chunks.push(e.data)
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        setUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType })))
      }
      r.start()
      rec.current = r
    } catch {
      setErr('Chưa dùng được micro nên không ghi âm. Đồng hồ vẫn chạy để anh tập nói.')
    }
    const C = transcribe ? RecClass() : undefined
    if (C) {
      const s = new C()
      s.lang = 'en-GB'; s.continuous = true; s.interimResults = false
      s.onresult = (e) => { heard.current = Array.from(e.results).map((x) => x[0].transcript).join(' ') }
      s.onerror = () => {}
      try { s.start(); sr.current = s } catch { /* trình duyệt từ chối */ }
    }
    setLeft(secs)
    setPhase('talk')
  }
  const finish = () => {
    stopAll()
    setPhase('done')
    window.setTimeout(() => done.current(heard.current.trim()), 900)
  }
  useEffect(() => {
    if (phase !== 'prep' && phase !== 'talk') return
    const t = window.setTimeout(() => {
      if (left > 1) setLeft(left - 1)
      else if (phase === 'prep') void talk()
      else finish()
    }, 1000)
    return () => window.clearTimeout(t)
  })

  return (
    <div className="flex flex-wrap items-center gap-3">
      {phase === 'idle' || phase === 'done' ? (
        <Btn tone="main" onClick={() => { setUrl(''); if (prep) { setLeft(prep); setPhase('prep') } else void talk() }}><Mic className="h-4 w-4" />{phase === 'done' ? 'Nói lại' : prep ? `Bắt đầu: ${prep} giây chuẩn bị, ${secs} giây nói` : `Bắt đầu nói ${secs} giây`}</Btn>
      ) : (
        <>
          <span className={`font-mono text-2xl font-bold tabular-nums ${phase === 'talk' ? 'text-rose-700' : 'text-amber-700'}`} role="timer">{left}s</span>
          <span className="text-sm text-slate-600">{phase === 'prep' ? 'Ghi ý chính ra giấy' : 'Đang nói'}</span>
          {phase === 'prep' ? <Btn onClick={() => void talk()}>Nói ngay</Btn> : <Btn onClick={finish}><Square className="h-4 w-4" />Dừng</Btn>}
        </>
      )}
      {url && phase === 'done' && <audio controls src={url} className="h-10 max-w-full" />}
      {err && <p className="w-full text-sm text-amber-800">{err}</p>}
    </div>
  )
}
