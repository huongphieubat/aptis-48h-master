import React from 'react'
import type { Block, Story } from '../data/formula'
import { Card } from './ui'

const input = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900'
export const ContextView: React.FC<{ blocks: Block[]; setBlocks: (b: Block[]) => void; stories: Story[]; setStories: (s: Story[]) => void; name: string; setName: (n: string) => void }> = ({ blocks, setBlocks, stories, setStories, name, setName }) => {
  const edit = (id: string, patch: Partial<Story>) => setStories(stories.map((s) => (s.id === id ? { ...s, ...patch } : s)))
  return (
    <div className="space-y-5">
      <Card title="Bối cảnh riêng" note="Mọi ví dụ trong Nói và Viết chỉ lấy từ đây. Sửa cho đúng sự thật một lần, rồi giữ nguyên đến lúc thi. Dữ liệu chỉ lưu trên trình duyệt này.">
        <label className="block max-w-sm text-sm font-semibold text-slate-700">Họ tên để ký email (không dấu)<input className={`${input} mt-1 font-normal`} value={name} onChange={(e) => setName(e.target.value)} placeholder="Nguyen Van A" /></label>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {blocks.map((b) => <label key={b.id} className="block text-sm font-semibold text-slate-700">{b.id}. {b.name}<textarea rows={5} spellCheck={false} className={`${input} mt-1 font-normal leading-relaxed`} value={b.phrases} onChange={(e) => setBlocks(blocks.map((x) => (x.id === b.id ? { ...x, phrases: e.target.value } : x)))} /></label>)}
        </div>
      </Card>
      <Card title="Chuyện dùng cho Nói Part 4" note="Mở bằng “I’d like to talk about the time when…”. Năm chuyện cuối cần tự ghi một chuyện thật.">
        <div className="space-y-4">
          {stories.map((s) => (
            <div key={s.id} className={`grid gap-2 rounded-xl border p-4 md:grid-cols-[1fr_1.4fr_1fr] ${s.line ? 'border-slate-200' : 'border-amber-300 bg-amber-50'}`}>
              <div><p className="font-bold text-slate-900">{s.name}</p><p className="text-sm text-slate-600">{s.topics}</p></div>
              <input aria-label={`Câu nối tiếp: ${s.name}`} className={input} value={s.line} placeholder="I …" onChange={(e) => edit(s.id, { line: e.target.value })} />
              <input aria-label={`Cảm xúc trước và sau: ${s.name}`} className={input} value={s.feelings} placeholder="nervous → happy" onChange={(e) => edit(s.id, { feelings: e.target.value })} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
