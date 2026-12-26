import React, { useState } from 'react'
import {
  BookOpen,
  UserCog,
  Copy,
  Check,
  Sparkles,
  Search,
  Layers,
  RotateCcw,
} from 'lucide-react'
import { STORY_CHAPTERS, STORY_EXAM_MAP } from '../data/storyUniverse'
import { DEFAULT_PROFILE, fillProfile, type UserProfile } from '../types'

interface StoryUniverseViewProps {
  profile: UserProfile
  onUpdateProfile: (next: UserProfile) => void
}

const colorMap: Record<string, { border: string; bg: string; badge: string; text: string }> = {
  emerald: {
    border: 'border-emerald-200',
    bg: 'bg-emerald-50/60',
    badge: 'bg-emerald-600 text-white',
    text: 'text-emerald-800',
  },
  indigo: {
    border: 'border-indigo-200',
    bg: 'bg-indigo-50/60',
    badge: 'bg-indigo-600 text-white',
    text: 'text-indigo-800',
  },
  amber: {
    border: 'border-amber-200',
    bg: 'bg-amber-50/60',
    badge: 'bg-amber-600 text-white',
    text: 'text-amber-900',
  },
  rose: {
    border: 'border-rose-200',
    bg: 'bg-rose-50/60',
    badge: 'bg-rose-600 text-white',
    text: 'text-rose-800',
  },
}

export const StoryUniverseView: React.FC<StoryUniverseViewProps> = ({
  profile,
  onUpdateProfile,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [mapperFilter, setMapperFilter] = useState<'ALL' | 'Speaking Part 4' | 'Writing Part 4'>('ALL')
  const [searchTerm, setSearchTerm] = useState('')
  const [showProfileEditor, setShowProfileEditor] = useState(false)

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1800)
  }

  const filteredMap = STORY_EXAM_MAP.filter((item) => {
    const matchCat = mapperFilter === 'ALL' || item.category === mapperFilter
    const matchSearch =
      !searchTerm.trim() ||
      item.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.angle.toLowerCase().includes(searchTerm.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div className="space-y-8">
      {/* Philosophy Header */}
      <section className="rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 text-white shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Layers className="w-4 h-4" /> Triết lý cốt lõi: One Life Universe
            </div>
            <h1 className="text-2xl font-extrabold">
              Vũ Trụ Câu Chuyện Thống Nhất — Học 4 Mảnh, Cân 90% Bài Nói & Viết
            </h1>
            <p className="text-sm text-slate-200 leading-relaxed">
              Thay vì học vẹt 30 câu chuyện giả tưởng rời rạc, bạn chỉ cần thuộc <strong>ĐÚNG 4 Mảnh Chuyện gắn chặt với đời thật của mình</strong> (cùng 1 gia đình, 1 công việc, 1 người bạn thân, 1 chuyến đi cuối tuần). Từ vựng và cảm xúc lặp lại tự nhiên qua mọi phần thi (trừ phần tả tranh bắt buộc theo ảnh đề cho).
            </p>
          </div>
          <button
            onClick={() => setShowProfileEditor((v) => !v)}
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-white/15 hover:bg-white/25 px-4 py-2.5 text-sm font-bold text-white ring-1 ring-white/20 transition cursor-pointer"
          >
            <UserCog className="w-4 h-4" />
            {showProfileEditor ? 'Ẩn tùy chỉnh hồ sơ' : 'Cá nhân hóa câu chuyện'}
          </button>
        </div>

        {/* Live Profile Customizer */}
        {showProfileEditor && (
          <div className="mt-5 pt-5 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-slate-900">
            {[
              { key: 'name', label: 'Tên gọi (Informal)' },
              { key: 'fullName', label: 'Họ tên đầy đủ (Formal)' },
              { key: 'city', label: 'Thành phố đang sống' },
              { key: 'job', label: 'Nghề nghiệp (tiếng Anh)' },
              { key: 'family', label: 'Sống cùng ai' },
              { key: 'friendName', label: 'Tên người bạn thân' },
              { key: 'favoritePlace', label: 'Địa điểm du lịch quen' },
              { key: 'hobby', label: 'Sở thích chính' },
            ].map((field) => (
              <label key={field.key} className="block">
                <span className="text-[11px] font-semibold text-indigo-200 block mb-1">
                  {field.label}
                </span>
                <input
                  type="text"
                  value={profile[field.key as keyof UserProfile]}
                  onChange={(e) =>
                    onUpdateProfile({
                      ...profile,
                      [field.key]: e.target.value,
                    })
                  }
                  className="w-full rounded-lg bg-white px-3 py-2 text-sm font-medium text-slate-900 outline-none focus:ring-2 focus:ring-amber-400"
                />
              </label>
            ))}
            <div className="sm:col-span-2 lg:col-span-4 flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <span className="text-xs text-indigo-200">Mục tiêu Band:</span>
                {(['B1', 'B2', 'C1'] as const).map((band) => (
                  <button
                    key={band}
                    onClick={() => onUpdateProfile({ ...profile, targetBand: band })}
                    className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                      profile.targetBand === band
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {band}
                  </button>
                ))}
              </div>
              <button
                onClick={() => onUpdateProfile(DEFAULT_PROFILE)}
                className="inline-flex items-center gap-1 text-xs text-indigo-200 hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Khôi phục mặc định
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 4 Core Chapters */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-600" />
          <h2 className="text-xl font-bold text-slate-900">
            4 Mảnh Ghép Cốt Truyện Gốc (Đọc to 3 lần để thuộc lòng khung)
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {STORY_CHAPTERS.map((ch) => {
            const theme = colorMap[ch.color]
            const script = fillProfile(ch.coreScriptEn, profile)
            const plotVi = fillProfile(ch.corePlotVi, profile)
            return (
              <div
                key={ch.id}
                className={`rounded-2xl border ${theme.border} bg-white shadow-xs overflow-hidden`}
              >
                <div className={`${theme.bg} px-5 py-4 border-b ${theme.border} flex flex-wrap items-center justify-between gap-2`}>
                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-extrabold ${theme.badge}`}>
                      {ch.code}
                    </span>
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900">
                        {fillProfile(ch.title, profile)}
                      </h3>
                      <p className="text-xs text-slate-600">{ch.subtitle}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full bg-white border ${theme.border} ${theme.text}`}>
                    {ch.badge}
                  </span>
                </div>

                <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Mạch logic tiếng Việt (để nhớ bối cảnh)
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">{plotVi}</p>
                    </div>

                    <div className="rounded-xl bg-slate-900 text-slate-100 p-4 relative">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                          Đoạn gốc Tiếng Anh (Học thuộc lõi này)
                        </span>
                        <button
                          onClick={() => handleCopy(ch.id, script)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300 hover:text-white bg-white/10 px-2.5 py-1 rounded-lg cursor-pointer"
                        >
                          {copiedId === ch.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" /> Đã copy
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" /> Copy
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-sm leading-relaxed whitespace-pre-line font-normal">
                        {script}
                      </p>
                    </div>

                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Trục cảm xúc lặp lại (Bí quyết ăn điểm B2/C1)
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {ch.emotionArc.map((e) => (
                          <span
                            key={e}
                            className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800"
                          >
                            {e}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
                      <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-2">
                        Cụm từ vàng lặp lại (Học 1 lần xài nhiều phần)
                      </div>
                      <div className="space-y-1.5">
                        {ch.reusableVocab.map((v) => (
                          <div
                            key={v.en}
                            className="flex items-baseline justify-between gap-2 text-xs border-b border-slate-200/60 pb-1 last:border-0 last:pb-0"
                          >
                            <span className="font-bold text-slate-900">{v.en}</span>
                            <span className="text-slate-600 text-right">{v.vi}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl bg-white border border-slate-200 p-4">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Áp dụng trực tiếp cho các phần thi
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        {ch.coversParts.map((cp) => (
                          <li key={cp} className="flex items-start gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                            <span>{fillProfile(cp, profile)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Story-to-Exam Mapper */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Bản Đồ Ánh Xạ Nhanh: Gặp Đề Nào → Rút Mảnh Chuyện Nào?
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Tra nhanh cách ghép 16 nhóm đề lớn của Speaking Part 4 & Writing Part 4 vào đúng 4 Mảnh chuyện của bạn.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Tìm đề (vd: thử thách, quà, book...)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-indigo-500"
              />
            </div>
            {(['ALL', 'Speaking Part 4', 'Writing Part 4'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setMapperFilter(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                  mapperFilter === cat
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat === 'ALL' ? 'Tất cả' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredMap.map((item) => {
            const chapter = STORY_CHAPTERS.find((c) => c.id === item.chapterId)!
            const theme = colorMap[chapter.color]
            return (
              <div
                key={item.topic}
                className="rounded-xl border border-slate-200 p-4 hover:border-indigo-300 transition space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-bold text-sm text-slate-900">
                    {item.topic}
                    {item.hotDec2026 && (
                      <span className="ml-2 inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                        HOT T12
                      </span>
                    )}
                  </div>
                  <span className={`shrink-0 text-[10px] font-extrabold px-2 py-0.5 rounded-md ${theme.badge}`}>
                    {chapter.code}
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  <strong>Góc ghép chuyện:</strong> {fillProfile(item.angle, profile)}
                </p>
                <p className="text-xs font-mono text-indigo-800 bg-indigo-50/70 rounded-lg px-2.5 py-1.5">
                  “{fillProfile(item.keyHookEn, profile)}”
                </p>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
