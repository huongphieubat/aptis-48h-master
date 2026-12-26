import { useState, useEffect } from 'react'
import {
  CalendarCheck,
  BookOpen,
  Headphones,
  Mic,
  PenTool,
  BookMarked,
  Zap,
  GraduationCap,
} from 'lucide-react'
import { DEFAULT_PROFILE, type TabId, type UserProfile } from './types'
import { PlanView } from './components/PlanView'
import { StoryUniverseView } from './components/StoryUniverseView'
import { ListeningRescueView } from './components/ListeningRescueView'
import { SpeakingView } from './components/SpeakingView'
import { WritingView } from './components/WritingView'
import { ReadingView } from './components/ReadingView'
import { GrammarVocabView } from './components/GrammarVocabView'

const NAV_ITEMS: { id: TabId; label: string; shortLabel: string; icon: typeof CalendarCheck; badge?: string }[] = [
  { id: 'plan', label: 'Lộ trình 48h (26–27/12)', shortLabel: 'Lộ trình', icon: CalendarCheck },
  { id: 'story', label: 'Vũ trụ Câu chuyện', shortLabel: 'Câu chuyện', icon: BookOpen, badge: 'Cốt lõi' },
  { id: 'listening', label: 'Cứu cánh Listening', shortLabel: 'Listening', icon: Headphones, badge: 'Ưu tiên' },
  { id: 'speaking', label: 'Speaking + Timer', shortLabel: 'Speaking', icon: Mic },
  { id: 'writing', label: 'Writing + Đếm từ', shortLabel: 'Writing', icon: PenTool },
  { id: 'reading', label: 'Reading T12', shortLabel: 'Reading', icon: BookMarked },
  { id: 'grammar', label: 'Grammar & Vocab', shortLabel: 'G & V', icon: Zap },
]

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('plan')

  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('aptis_48h_profile')
      return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE
    } catch {
      return DEFAULT_PROFILE
    }
  })

  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('aptis_48h_tasks')
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    localStorage.setItem('aptis_48h_profile', JSON.stringify(profile))
  }, [profile])

  useEffect(() => {
    localStorage.setItem('aptis_48h_tasks', JSON.stringify(completedTasks))
  }, [completedTasks])

  const handleToggleTask = (id: string) => {
    setCompletedTasks((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fafaf7]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14 gap-3">
            <button
              onClick={() => setActiveTab('plan')}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-extrabold tracking-tight text-slate-900 leading-none">
                  APTIS 48H Master
                </div>
                <div className="text-[11px] font-medium text-slate-500">
                  26–27/12/2026 · Hồ sơ: {profile.name} ({profile.targetBand})
                </div>
              </div>
            </button>

            <div className="hidden xl:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon
                const active = activeTab === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      active
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                    {item.badge && (
                      <span
                        className={`text-[9px] uppercase font-extrabold px-1.5 py-0.5 rounded-full ${
                          active ? 'bg-amber-400 text-slate-950' : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Mobile / Tablet scrollable nav */}
          <div className="xl:hidden flex items-center gap-1.5 overflow-x-auto pb-2.5 pt-0.5 no-scrollbar">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const active = activeTab === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.shortLabel}</span>
                </button>
              )
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'plan' && (
          <PlanView
            completedTasks={completedTasks}
            onToggleTask={handleToggleTask}
            onNavigate={(t) => {
              setActiveTab(t)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            profile={profile}
          />
        )}
        {activeTab === 'story' && (
          <StoryUniverseView profile={profile} onUpdateProfile={setProfile} />
        )}
        {activeTab === 'listening' && <ListeningRescueView />}
        {activeTab === 'speaking' && <SpeakingView profile={profile} />}
        {activeTab === 'writing' && <WritingView profile={profile} />}
        {activeTab === 'reading' && <ReadingView />}
        {activeTab === 'grammar' && <GrammarVocabView />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        APTIS 48H Master Studio · Tổng hợp từ kho tài liệu APTIS – Edulife & Review ca thi thực tế tháng 12/2026 · Chúc {profile.name} thi đạt {profile.targetBand} rực rỡ!
      </footer>
    </div>
  )
}

export default App
