import { useState } from 'react'
import { DEFAULT_BLOCKS, DEFAULT_STORIES, type Block, type Story } from './data/formula'
import type { Result } from './lib/assess'
import { legacyName, useStored } from './lib/storage'
import type { TabId } from './types'
import { PlanView } from './components/PlanView'
import { TestView } from './components/TestView'
import { FormulaView } from './components/FormulaView'
import { ContextView } from './components/ContextView'
import { SpeakingView, type MyPrompt } from './components/SpeakingView'
import { WritingView } from './components/WritingView'
import { ListeningRescueView } from './components/ListeningRescueView'
import { ReadingView } from './components/ReadingView'
import { GrammarVocabView } from './components/GrammarVocabView'

const NAV: { id: TabId; label: string }[] = [
  { id: 'plan', label: 'Kế hoạch' }, { id: 'test', label: 'Kiểm tra' }, { id: 'formula', label: 'Công thức' }, { id: 'context', label: 'Bối cảnh' },
  { id: 'speaking', label: 'Nói' }, { id: 'writing', label: 'Viết' }, { id: 'listening', label: 'Nghe' }, { id: 'reading', label: 'Đọc' }, { id: 'grammar', label: 'Ngữ pháp' },
]

export function App() {
  const [tab, setTab] = useState<TabId>('plan')
  const [results, setResults] = useStored<Result[]>('aptis_v2_results', [])
  const [blocks, setBlocks] = useStored<Block[]>('aptis_v2_blocks', DEFAULT_BLOCKS)
  const [stories, setStories] = useStored<Story[]>('aptis_v2_stories', DEFAULT_STORIES)
  const [name, setName] = useStored('aptis_v2_name', legacyName())
  const [mine, setMine] = useStored<MyPrompt[]>('aptis_v2_mine', [])
  const go = (t: TabId) => { window.speechSynthesis?.cancel(); setTab(t); window.scrollTo({ top: 0 }) }
  return (
    <div className="flex min-h-screen flex-col bg-[#fafaf7]">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2.5 sm:px-6 xl:flex-row xl:items-center xl:justify-between">
          <span className="py-1 text-base font-extrabold text-slate-900">Luyện Aptis B2</span>
          <nav aria-label="Các phần" className="flex gap-1 overflow-x-auto">
            {NAV.map((n) => <button key={n.id} type="button" aria-current={tab === n.id ? 'page' : undefined} onClick={() => go(n.id)} className={`shrink-0 cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold ${tab === n.id ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'}`}>{n.label}</button>)}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
        {tab === 'plan' && <PlanView results={results} go={go} />}
        {tab === 'test' && <TestView results={results} addResult={(r) => setResults((x) => [...x, r])} />}
        {tab === 'formula' && <FormulaView blocks={blocks} />}
        {tab === 'context' && <ContextView {...{ blocks, setBlocks, stories, setStories, name, setName }} />}
        {tab === 'speaking' && <SpeakingView {...{ blocks, stories, mine, setMine }} />}
        {tab === 'writing' && <WritingView mine={mine} name={name} />}
        {tab === 'listening' && <ListeningRescueView />}
        {tab === 'reading' && <ReadingView />}
        {tab === 'grammar' && <GrammarVocabView />}
      </main>
    </div>
  )
}
export default App
