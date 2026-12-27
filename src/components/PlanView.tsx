import React from 'react'
import {
  CalendarCheck,
  CheckCircle2,
  Circle,
  Flame,
  ShieldCheck,
  ArrowRight,
  Clock,
  Sparkles,
  AlertTriangle,
} from 'lucide-react'
import {
  STUDY_PLAN_48H,
  FIVE_SKILL_RULES,
  DEC_2026_HOT_BOARD,
} from '../data/planAndRules'
import type { TabId, UserProfile } from '../types'

interface PlanViewProps {
  completedTasks: Record<string, boolean>
  onToggleTask: (id: string) => void
  onNavigate: (tab: TabId) => void
  profile: UserProfile
}

export const PlanView: React.FC<PlanViewProps> = ({
  completedTasks,
  onToggleTask,
  onNavigate,
  profile,
}) => {
  const allTasks = STUDY_PLAN_48H.flatMap((s) => s.tasks)
  const doneCount = allTasks.filter((t) => completedTasks[t.id]).length
  const pct = Math.round((doneCount / allTasks.length) * 100)

  const day1Sessions = STUDY_PLAN_48H.filter((s) => s.day.startsWith('Chặng 1–2'))
  const day2Sessions = STUDY_PLAN_48H.filter((s) => s.day.startsWith('Chặng 3–5'))

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 p-6 sm:p-8 text-white shadow-lg">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-amber-300 ring-1 ring-white/15">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Chiến dịch 48 Giờ · 26 & 27/12/2026 · Mục tiêu {profile.targetBand}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              APTIS ESOL 48H Master Studio — Chào {profile.name}!
            </h1>
            <p className="text-sm sm:text-base text-indigo-100/90 leading-relaxed">
              Thiết kế riêng cho 2 ngày nước rút: <strong className="text-white">1 Vũ trụ Câu chuyện Thống nhất</strong> dùng xuyên suốt Speaking & Writing +{' '}
              <strong className="text-amber-300">Hệ thống Cứu cánh Listening (Micro-Sprint 5–7 phút)</strong> chống tụt tập trung +{' '}
              <strong className="text-emerald-300">Radar đề HOT tháng 12/2026</strong>.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={() => onNavigate('story')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white text-indigo-950 px-4 py-2 text-sm font-bold hover:bg-indigo-50 transition cursor-pointer"
              >
                1. Vào Vũ trụ Câu chuyện <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('listening')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 text-slate-950 px-4 py-2 text-sm font-bold hover:bg-amber-300 transition cursor-pointer"
              >
                2. Cứu cánh Listening ngay <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="shrink-0 rounded-2xl bg-white/10 p-5 backdrop-blur-md ring-1 ring-white/15 min-w-[230px]">
            <div className="flex items-center justify-between text-xs font-semibold text-indigo-200 mb-2">
              <span>TIẾN ĐỘ 2 NGÀY</span>
              <span className="font-mono text-white">{doneCount}/{allTasks.length} nhiệm vụ</span>
            </div>
            <div className="text-4xl font-extrabold text-white mb-2">{pct}%</div>
            <div className="h-2.5 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-300 transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="text-[11px] text-indigo-200 mt-2.5">
              Tự động lưu trên trình duyệt. Tick từng bước để giữ nhịp độ!
            </p>
          </div>
        </div>
      </section>

      {/* Dec 2026 Hot Radar */}
      <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-600" />
            <h2 className="text-lg font-bold text-slate-900">
              Radar Đề Thi Thực Tế Tháng 12/2026 (Cập nhật đến 20/12/2026)
            </h2>
          </div>
          <span className="text-xs font-medium text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full">
            Tổng hợp từ kho Edulife + Review ca thi 05/12 – 20/12
          </span>
        </div>

        <div className="mb-4 rounded-xl bg-white border border-amber-200/80 p-3.5 flex items-start gap-3 text-sm text-slate-700">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong className="text-slate-900">3 Biến động chí mạng cuối năm 2026:</strong>{' '}
            (1) Reading Part 5 <strong>đảo thứ tự đoạn văn</strong> (không học vẹt A-B-C-D);
            (2) Writing CLB <strong>giữ tên cũ nhưng đổi tình huống Email Part 4</strong> (phải dùng 3 Kịch bản đa năng);
            (3) Listening tăng paraphrase sâu và có các chủ đề mới như <em>Urban Farming, Homeschooling, A Break from Studying, Remote Work</em>.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {DEC_2026_HOT_BOARD.map((row) => (
            <div
              key={row.skill}
              className="rounded-xl bg-white border border-slate-200/80 p-3.5 shadow-xs"
            >
              <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 mb-2">
                {row.skill}
              </div>
              <ul className="space-y-1 text-xs sm:text-sm text-slate-700">
                {row.items.map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 5-Skill Golden Rules Master Summary */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-indigo-600" />
          <h2 className="text-xl font-bold text-slate-900">
            Nguyên Tắc Vàng Dễ Nhớ Nhất — Toàn Cảnh 5 Phần Thi APTIS
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {FIVE_SKILL_RULES.map((card) => (
            <div
              key={card.skill}
              className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs hover:border-indigo-300 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-base font-extrabold text-slate-900">{card.skill}</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                      {card.examOrder}
                    </span>
                    <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {card.duration}
                    </span>
                  </div>
                </div>
                <p className="text-xs font-medium text-slate-500 mb-3 pb-2 border-b border-slate-100">
                  {card.structure}
                </p>
                <ul className="space-y-1.5 text-sm text-slate-700 mb-3">
                  {card.goldenRules.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-bold shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-lg bg-amber-50 border border-amber-100 px-3 py-2 text-xs text-amber-900">
                  <strong>T12/2026:</strong> {card.dec2026Alert}
                </div>
              </div>

              <button
                onClick={() => onNavigate(card.tabId)}
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900 cursor-pointer"
              >
                Mở phòng luyện chuyên sâu <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 2-Day Interactive Roadmap */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <CalendarCheck className="w-5 h-5 text-emerald-600" />
          <h2 className="text-xl font-bold text-slate-900">
            Lộ Trình Chiến Đấu 2 Ngày (26/12 & 27/12/2026)
          </h2>
        </div>

        {[
          { label: 'CHẶNG 1–2 (NHỊP 25–5) — Khóa 7 Ký Hiệu [T][C][V][B][E][W][D] & Trọn Bộ Speaking B2+', sessions: day1Sessions, accent: 'indigo' },
          { label: 'CHẶNG 3–5 (NHỊP 25–5) — Cứu Cánh Listening Pin Não, Writing, Reading & Khóa Trí Nhớ Trước Khi Ngủ', sessions: day2Sessions, accent: 'emerald' },
        ].map((group) => (
          <div key={group.label} className="space-y-3">
            <div
              className={`inline-block text-xs font-extrabold tracking-wide px-3 py-1.5 rounded-lg ${
                group.accent === 'indigo'
                  ? 'bg-indigo-100 text-indigo-900'
                  : 'bg-emerald-100 text-emerald-900'
              }`}
            >
              {group.label}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {group.sessions.map((session) => {
                const sessionDone = session.tasks.filter((t) => completedTasks[t.id]).length
                return (
                  <div
                    key={session.id}
                    className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs flex flex-col"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-slate-500">
                        <Clock className="w-3.5 h-3.5" /> {session.timeSlot}
                      </span>
                      <span className="text-xs font-bold text-emerald-700">
                        {sessionDone}/{session.tasks.length}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-1">{session.title}</h3>
                    <span className="inline-block self-start text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 mb-2">
                      {session.focusBadge}
                    </span>
                    <p className="text-xs text-slate-600 mb-3">{session.goal}</p>

                    <div className="space-y-2 mt-auto">
                      {session.tasks.map((task) => {
                        const checked = !!completedTasks[task.id]
                        return (
                          <div
                            key={task.id}
                            className={`rounded-xl border p-2.5 transition ${
                              checked
                                ? 'bg-emerald-50/70 border-emerald-200'
                                : 'bg-slate-50/70 border-slate-200/80 hover:border-indigo-300'
                            }`}
                          >
                            <button
                              onClick={() => onToggleTask(task.id)}
                              className="w-full text-left flex items-start gap-2.5 cursor-pointer"
                            >
                              {checked ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              ) : (
                                <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                              )}
                              <div className="flex-1 text-xs leading-relaxed">
                                <span className={checked ? 'line-through text-slate-500' : 'text-slate-800 font-medium'}>
                                  {task.text}
                                </span>
                                <div className="mt-1 flex items-center justify-between gap-2">
                                  <span className="font-mono text-[10px] text-slate-500">{task.duration}</span>
                                  {task.tabHint && (
                                    <span
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        onNavigate(task.tabHint!)
                                      }}
                                      className="text-[11px] font-bold text-indigo-600 hover:underline"
                                    >
                                      Mở tab →
                                    </span>
                                  )}
                                </div>
                              </div>
                            </button>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </section>

      {/* Exam Day Survival Box */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h3 className="text-base font-bold text-slate-900 mb-3">
          Checklist Phòng Thi British Council (Từ kinh nghiệm thực tế)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-700">
          <div className="rounded-xl bg-slate-50 p-3.5">
            <div className="font-bold text-slate-900 mb-1">1. Giấy tờ & Trang phục</div>
            <p className="text-xs leading-relaxed">
              Mang <strong>CCCD bản chính</strong> còn hạn, không bong tróc. Có mặt trước 45–60 phút. Mặc quần thoải mái dễ kiểm tra an ninh và <strong>mang áo khoác</strong> vì phòng thi máy tính rất lạnh.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5">
            <div className="font-bold text-slate-900 mb-1">2. Quy tắc cộng điểm B1 / B2</div>
            <p className="text-xs leading-relaxed">
              APTIS chấm thang 0–50 cho 4 kỹ năng chính (Overall 0–200). Grammar & Vocab hỗ trợ kéo sát biên (khi 4 kỹ năng ở ngưỡng ranh giới). <strong>Đẩy mạnh Writing & Speaking</strong> để gánh điểm cho Listening!
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5">
            <div className="font-bold text-slate-900 mb-1">3. Tâm lý khi gặp đề mới</div>
            <p className="text-xs leading-relaxed">
              Nếu Listening gặp 1 câu khó → <strong>bỏ qua ngay trong đầu</strong>, hít sâu 3 giây chuyển sang câu tiếp theo, tuyệt đối không để 1 câu hỏng kéo sập cả bài!
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
