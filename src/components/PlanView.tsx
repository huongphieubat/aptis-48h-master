import React, { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { DRILL, EXAM, SLOTS } from '../data/plan'
import { SKILL_NAME, type Skill } from '../data/tests'
import { first, isProductive, latest, weakest, type Result } from '../lib/assess'
import { useStored } from '../lib/storage'
import type { TabId } from '../types'
import { Btn, Card } from './ui'

const hm = (iso: string) => new Intl.DateTimeFormat('vi-VN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date(iso))
const DAY: Record<string, string> = { '27': 'Chủ nhật 27/12', '28': 'Thứ hai 28/12', '29': 'Thứ ba 29/12' }

export const PlanView: React.FC<{ results: Result[]; go: (t: TabId) => void }> = ({ results, go }) => {
  const [done, setDone] = useStored<Record<string, boolean>>('aptis_v2_plan', {})
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => { const t = window.setInterval(() => setNow(Date.now()), 30000); return () => window.clearInterval(t) }, [])
  const weak = weakest(results)
  const last = latest(results)
  const hours = Math.max(0, Math.floor((new Date(EXAM).getTime() - now) / 3600000))
  const next = SLOTS.find((s) => !done[s.id] && new Date(s.to).getTime() > now)
  const resolve = (s: (typeof SLOTS)[number]): { task: string; tab?: TabId } => {
    if (s.flex === undefined) return { task: s.task, tab: s.tab }
    const k = weak[s.flex]
    return k ? { task: DRILL[k].task, tab: DRILL[k].tab } : { task: 'Luyện phần yếu nhất. Trang sẽ chọn sau khi có kết quả đo năng lực.', tab: 'test' }
  }
  const skills: Skill[] = ['listening', 'reading', 'writing', 'speaking', 'gv']
  return (
    <div className="space-y-5">
      <Card title={hours > 0 ? `Còn ${hours} giờ đến giờ thi, 14:00 thứ ba 29/12` : 'Đến giờ thi rồi'} note="Mục tiêu: B2 chung. Mức an toàn là ba kỹ năng B2, kỹ năng còn lại không dưới B1.">
        {next && <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-indigo-50 p-4"><p className="text-indigo-950"><strong>Việc tiếp theo, {hm(next.from)}:</strong> {resolve(next).task}</p>{resolve(next).tab && <Btn tone="main" onClick={() => go(resolve(next).tab!)}>Mở <ArrowRight className="h-4 w-4" /></Btn>}</div>}
      </Card>
      <Card title="Năng lực hiện tại" note="Tỷ lệ đúng ở lần làm đầu tiên trong trang này, không quy đổi sang thang 50. Trang không chấm được Nói và Viết: chép bài để nhờ Claude chấm.">
        <div className="space-y-3">
          {skills.map((k) => (
            <div key={k} className="flex flex-wrap items-center gap-3">
              <span className="w-44 font-semibold text-slate-800">{SKILL_NAME[k]}</span>
              <div className="h-3 min-w-32 flex-1 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-indigo-500" style={{ width: `${isProductive(k) ? 0 : first(results, k)?.pct ?? 0}%` }} /></div>
              <span className="w-24 text-right text-sm tabular-nums text-slate-700">{!last[k] ? 'chưa làm' : isProductive(k) ? 'chờ chấm' : `${first(results, k)!.pct}%`}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-700">{weak.length ? <>Ưu tiên lúc này: <strong>{SKILL_NAME[weak[0]]}</strong>{weak[1] && <>, sau đó là <strong>{SKILL_NAME[weak[1]]}</strong></>}.</> : 'Làm bài Đo năng lực để trang chọn phần cần ưu tiên.'}</p>
        {!weak.length && <Btn tone="main" className="mt-3" onClick={() => go('test')}>Đo năng lực</Btn>}
      </Card>
      {['27', '28', '29'].map((day) => (
        <Card key={day} title={DAY[day]}>
          <div className="divide-y divide-slate-100">
            {SLOTS.filter((s) => s.from.slice(8, 10) === day).map((s) => {
              const r = resolve(s)
              return (
                <div key={s.id} className="flex flex-wrap items-center gap-3 py-3">
                  <input type="checkbox" aria-label={`Xong: ${r.task}`} className="h-5 w-5" checked={!!done[s.id]} onChange={(e) => setDone((x) => ({ ...x, [s.id]: e.target.checked }))} />
                  <span className="w-28 text-sm tabular-nums text-slate-600">{hm(s.from)}–{hm(s.to)}</span>
                  <span className={`min-w-60 flex-1 ${done[s.id] ? 'text-slate-400 line-through' : 'text-slate-900'}`}>{r.task}<span className="block text-sm text-slate-500">{s.goal}</span></span>
                  {r.tab && <Btn onClick={() => go(r.tab!)}>Mở</Btn>}
                </div>
              )
            })}
          </div>
        </Card>
      ))}
      <Card title="Ngày thi">
        <ul className="list-disc space-y-1.5 pl-5 text-slate-700">
          <li><strong>Để mọi giấy ghi chú ở nhà.</strong> Mang bài soạn sẵn vào phòng thi có thể bị <a className="underline" href="https://www.britishcouncil.vn/sites/default/files/aptis-esol-test-day-ban-policy-for-test-takers-eng.pdf" target="_blank" rel="noreferrer">cấm thi một năm</a>.</li>
          <li>Mang giấy tờ tùy thân và có mặt theo giờ ghi trên giấy báo thi.</li>
          <li>Hai tối trước ngày thi, ngủ trước 22:30.</li>
        </ul>
      </Card>
    </div>
  )
}
