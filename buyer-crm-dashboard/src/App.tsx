import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { StoreProvider, useStore } from './store'
import { ToastProvider } from './components/toast'
import { BottomNav, NAV, Sidebar, TopBar, type screen } from './components/layout'
import { Today } from './screens/Today'
import { Approvals } from './screens/Approvals'
import { FollowUps } from './screens/FollowUps'
import { Buyers } from './screens/Buyers'
import { History } from './screens/History'
import { Settings } from './screens/Settings'
import { is_waiting } from './lib/followup'
import type { go_fn, nav_target } from './nav'

const TITLES: Record<screen, string> = {
  today: 'Today', approvals: 'Approvals', follow_ups: 'Follow-ups', buyers: 'Buyers', history: 'History', settings: 'Settings',
}

function read_hash(): nav_target {
  const id = window.location.hash.replace('#', '') as screen
  return { screen: NAV.some((n) => n.id === id) ? id : 'today' }
}

function Shell() {
  const { state } = useStore()
  const [nav, setNav] = useState<nav_target & { n: number }>(() => ({ ...read_hash(), n: 0 }))
  const go: go_fn = useCallback((t) => {
    const target = typeof t === 'string' ? { screen: t } : t
    setNav((p) => ({ ...target, n: p.n + 1 }))
    if (window.location.hash !== `#${target.screen}`) history.pushState(null, '', `#${target.screen}`)
    window.scrollTo({ top: 0 })
  }, [])
  useEffect(() => {
    const on = () => setNav((p) => ({ ...read_hash(), n: p.n + 1 }))
    window.addEventListener('popstate', on)
    return () => window.removeEventListener('popstate', on)
  }, [])
  const badge = state.items.filter(is_waiting).length

  return (
    <div className="flex min-h-dvh">
      <Sidebar current={nav.screen} go={go} badge={badge} />
      <div className="min-w-0 flex-1 pb-24 md:pb-8">
        <TopBar title={TITLES[nav.screen]} go={go} />
        <AnimatePresence mode="wait">
          <motion.main key={nav.screen} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}
            className="mx-auto max-w-[1400px] px-4 py-5 md:px-8">
            {nav.screen === 'today' && <Today go={go} />}
            {nav.screen === 'approvals' && <Approvals key={nav.n} initial_filter={nav.filter} initial_item={nav.item_id} />}
            {nav.screen === 'follow_ups' && <FollowUps go={go} />}
            {nav.screen === 'buyers' && <Buyers key={nav.n} open_buyer={nav.buyer_id} />}
            {nav.screen === 'history' && <History />}
            {nav.screen === 'settings' && <Settings />}
          </motion.main>
        </AnimatePresence>
      </div>
      <BottomNav current={nav.screen} go={go} badge={badge} />
    </div>
  )
}

export function App() {
  return (
    <StoreProvider>
      <ToastProvider>
        <Shell />
      </ToastProvider>
    </StoreProvider>
  )
}
