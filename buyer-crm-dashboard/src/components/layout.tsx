import { Bell, CalendarClock, History, Inbox, LayoutDashboard, Moon, Settings, Sun, Users } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { cn } from '../lib/utils'
import { dhaka_clock } from '../lib/time'
import { useStore } from '../store'
import { is_waiting } from '../lib/followup'

export type screen = 'today' | 'approvals' | 'follow_ups' | 'buyers' | 'history' | 'settings'

export const NAV: { id: screen; label: string; icon: ReactNode }[] = [
  { id: 'today', label: 'Today', icon: <LayoutDashboard /> },
  { id: 'approvals', label: 'Approvals', icon: <Inbox /> },
  { id: 'follow_ups', label: 'Follow-ups', icon: <CalendarClock /> },
  { id: 'buyers', label: 'Buyers', icon: <Users /> },
  { id: 'history', label: 'History', icon: <History /> },
  { id: 'settings', label: 'Settings', icon: <Settings /> },
]

export function Sidebar({ current, go, badge }: { current: screen; go: (s: screen) => void; badge: number }) {
  return (
    <aside className="sticky top-0 hidden h-dvh w-[84px] shrink-0 flex-col items-center gap-2 bg-brand-900 py-5 md:flex dark:bg-[#07211a]">
      <div className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-white/10 text-sm font-black tracking-tight text-white ring-1 ring-white/15">US</div>
      <nav className="flex flex-1 flex-col items-center gap-1.5" aria-label="Main">
        {NAV.map((n) => {
          const active = n.id === current
          return (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              aria-current={active ? 'page' : undefined}
              className={cn('group relative flex w-16 flex-col items-center gap-1 rounded-2xl py-2.5 text-[10px] font-semibold transition-colors [&_svg]:size-5',
                active ? 'text-white' : 'text-emerald-100/60 hover:bg-white/5 hover:text-white')}
            >
              {active && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-2xl bg-white/12 ring-1 ring-white/15" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <span className="relative">{n.icon}
                {n.id === 'approvals' && badge > 0 && <span className="absolute -right-2 -top-1.5 rounded-full bg-amber-400 px-1 text-[9px] font-bold leading-4 text-amber-950">{badge}</span>}
              </span>
              <span className="relative">{n.label}</span>
            </button>
          )
        })}
      </nav>
      <p className="px-2 text-center text-[9px] leading-tight text-emerald-100/40">Utter<br />Sourcing</p>
    </aside>
  )
}

export function BottomNav({ current, go, badge }: { current: screen; go: (s: screen) => void; badge: number }) {
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-brand-900/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden dark:bg-[#07211a]/95">
      <div className="grid grid-cols-6">
        {NAV.map((n) => {
          const active = n.id === current
          return (
            <button key={n.id} onClick={() => go(n.id)} aria-current={active ? 'page' : undefined}
              className={cn('relative flex flex-col items-center gap-0.5 py-2.5 text-[10px] font-semibold [&_svg]:size-5', active ? 'text-white' : 'text-emerald-100/55')}>
              {active && <motion.span layoutId="bnav-dot" className="absolute top-0 h-0.5 w-8 rounded-full bg-emerald-300" />}
              <span className="relative">{n.icon}
                {n.id === 'approvals' && badge > 0 && <span className="absolute -right-2 -top-1 rounded-full bg-amber-400 px-1 text-[9px] font-bold leading-4 text-amber-950">{badge}</span>}
              </span>
              {n.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export function TopBar({ title, go }: { title: string; go: (s: screen) => void }) {
  const { state, dispatch } = useStore()
  const [now, setNow] = useState(() => new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 30_000); return () => clearInterval(t) }, [])
  const waiting = state.items.filter(is_waiting).length
  const dark = state.settings.dark_mode
  return (
    <header className="sticky top-0 z-30 flex items-center gap-2 border-b border-slate-200/70 bg-slate-100/85 px-4 py-3 backdrop-blur md:px-8 dark:border-white/5 dark:bg-[#0d1512]/85">
      <h1 className="truncate text-lg font-bold tracking-tight md:text-xl">{title}</h1>
      <span className="rounded-md bg-amber-400 px-1.5 py-0.5 text-[10px] font-black tracking-wider text-amber-950" title="Synthetic demo data – no real buyers">DEMO DATA</span>
      <div className="ml-auto flex items-center gap-1.5">
        <span className="hidden rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-600 ring-1 ring-slate-200 sm:inline dark:bg-white/5 dark:text-slate-300 dark:ring-white/10">
          Dhaka · {dhaka_clock(now)}
        </span>
        <button onClick={() => dispatch({ type: 'update_settings', patch: { dark_mode: !dark } })} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="rounded-xl bg-white p-2.5 text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-white/5 dark:text-slate-300 dark:ring-white/10">
          {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </button>
        <button onClick={() => go('approvals')} aria-label={`${waiting} emails waiting for approval`}
          className="relative rounded-xl bg-white p-2.5 text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-white/5 dark:text-slate-300 dark:ring-white/10">
          <Bell className="size-4" />
          {waiting > 0 && <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-red-500 px-1 text-center text-[10px] font-bold leading-5 text-white">{waiting}</span>}
        </button>
      </div>
    </header>
  )
}
