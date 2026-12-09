import { LayoutGroup, motion } from 'framer-motion'
import { CalendarClock, CircleAlert, Inbox, MailCheck, MessageSquareReply, PenLine } from 'lucide-react'
import { useMemo, type ReactNode } from 'react'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { useStore } from '../store'
import { Avatar, Card, Counter, Flag } from '../components/ui/misc'
import { ChatgptChip, EmailCount, EmailTypeChip, FollowUpChip } from '../components/chips'
import { follow_up_info, is_waiting } from '../lib/followup'
import { cn } from '../lib/utils'
import { dhaka_hour, fmt_in, DHAKA_TZ } from '../lib/time'
import type { approval_item, item_status } from '../types'
import type { go_fn } from '../nav'

const COLUMNS: { id: item_status; label: string; dot: string }[] = [
  { id: 'draft_ready', label: 'Draft ready', dot: 'bg-sky-400' },
  { id: 'chatgpt_reviewed', label: 'ChatGPT reviewed', dot: 'bg-violet-400' },
  { id: 'awaiting_approval', label: 'Awaiting approval', dot: 'bg-amber-400' },
  { id: 'approved_to_send', label: 'Approved to send', dot: 'bg-emerald-500' },
  { id: 'sent', label: 'Sent', dot: 'bg-slate-400' },
  { id: 'replied', label: 'Replied', dot: 'bg-fuchsia-400' },
]

function Kpi({ label, value, icon, tone, onClick }: { label: string; value: number; icon: ReactNode; tone: string; onClick: () => void }) {
  return (
    <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} onClick={onClick} className="text-left">
      <Card className="h-full p-4">
        <div className={cn('mb-3 inline-flex rounded-xl p-2 [&_svg]:size-4', tone)}>{icon}</div>
        <div className="text-3xl font-extrabold tracking-tight"><Counter value={value} /></div>
        <div className="mt-0.5 text-xs font-medium leading-snug text-slate-500 dark:text-slate-400">{label}</div>
      </Card>
    </motion.button>
  )
}

export function Today({ go }: { go: go_fn }) {
  const { state, buyer_of } = useStore()
  const now = new Date()
  const s = state.settings

  const infos = useMemo(() => new Map(state.buyers.map((b) => [b.buyer_id, follow_up_info(b, state.items, s, now)])),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.buyers, state.items, s])

  const due = state.buyers
    .filter((b) => b.emails_sent_count > 0)
    .map((b) => ({ b, info: infos.get(b.buyer_id)! }))
    .filter(({ info }) => info.status !== 'stopped' && info.days != null && info.days <= 0)
    .sort((a, b) => (a.info.days ?? 0) - (b.info.days ?? 0))

  const kpi = {
    waiting: state.items.filter(is_waiting).length,
    correction: state.items.filter((i) => i.status === 'needs_correction').length,
    approved: state.items.filter((i) => i.status === 'approved_to_send').length,
    due_today: due.length,
    replies: state.messages.filter((m) => m.is_new).length,
  }

  const chart = useMemo(() => {
    const days: { day: string; sent: number }[] = []
    for (let i = 13; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86_400_000)
      const key = fmt_in(DHAKA_TZ, d, { year: 'numeric', month: '2-digit', day: '2-digit' })
      const sent = state.items.filter((it) => it.sent_at && fmt_in(DHAKA_TZ, new Date(it.sent_at), { year: 'numeric', month: '2-digit', day: '2-digit' }) === key).length
      days.push({ day: fmt_in(DHAKA_TZ, d, { day: 'numeric' }), sent })
    }
    return days
  }, [state.items])

  const h = dhaka_hour(now)
  const greeting = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="space-y-6">
      <div>
        <p className="text-2xl font-bold tracking-tight md:text-3xl">{greeting}, Soliman</p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {kpi.waiting > 0 ? `${kpi.waiting} email${kpi.waiting === 1 ? '' : 's'} waiting for your approval.` : 'Nothing is waiting for your approval.'} Nothing is ever sent from this dashboard.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <Kpi label="Waiting for my approval" value={kpi.waiting} icon={<Inbox />} tone="bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300" onClick={() => go({ screen: 'approvals', filter: 'all' })} />
        <Kpi label="Needs correction" value={kpi.correction} icon={<PenLine />} tone="bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300" onClick={() => go({ screen: 'approvals', filter: 'needs_correction' })} />
        <Kpi label="Approved – ready for me to send" value={kpi.approved} icon={<MailCheck />} tone="bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300" onClick={() => go({ screen: 'approvals', filter: 'approved_to_send' })} />
        <Kpi label="Follow-ups due today" value={kpi.due_today} icon={<CalendarClock />} tone="bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300" onClick={() => go('follow_ups')} />
        <Kpi label="New buyer replies" value={kpi.replies} icon={<MessageSquareReply />} tone="bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300" onClick={() => go('buyers')} />
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="p-4">
          <div className="mb-3 flex items-center gap-2">
            <CircleAlert className="size-4 text-red-500" />
            <h2 className="text-sm font-bold">Due today</h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">follow-ups due today or overdue</span>
          </div>
          {due.length === 0 ? (
            <p className="py-3 text-sm text-slate-500 dark:text-slate-400">No follow-ups are due today.</p>
          ) : (
            <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              {due.map(({ b, info }) => (
                <button key={b.buyer_id} onClick={() => go({ screen: 'buyers', buyer_id: b.buyer_id })}
                  className="flex min-w-[230px] items-center gap-3 rounded-2xl bg-slate-50 p-3 text-left ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-white/5 dark:ring-white/10 dark:hover:bg-white/10">
                  <Avatar name={b.contact_name} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold"><Flag code={b.country} /> {b.company_name}</p>
                    <div className="mt-1"><FollowUpChip s={info.status} text={info.reason} /></div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </Card>
        <Card className="p-4">
          <h2 className="text-sm font-bold">Emails marked sent</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">last 14 days</p>
          <div className="mt-2 h-24">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chart} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} interval={1} />
                <Tooltip cursor={{ fill: 'rgba(20,100,72,0.08)' }} contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="sent" fill="#18805a" radius={[6, 6, 2, 2]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <section>
        <div className="mb-3 flex items-baseline gap-2">
          <h2 className="text-base font-bold">Email flow</h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">tap a card to open it</span>
        </div>
        <LayoutGroup>
          <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-3 [contain:paint] md:-mx-8 md:px-8">
            {COLUMNS.map((col) => {
              const cards = state.items
                .filter((i) => i.status === col.id)
                .sort((a, b) => (b.sent_at ?? b.created_at).localeCompare(a.sent_at ?? a.created_at))
              return (
                <div key={col.id} className="w-[272px] shrink-0 snap-start rounded-2xl bg-slate-200/50 p-2.5 dark:bg-white/[0.03]">
                  <div className="mb-2 flex items-center gap-2 px-1.5">
                    <span className={cn('size-2 rounded-full', col.dot)} />
                    <span className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">{col.label}</span>
                    <span className="ml-auto rounded-full bg-white px-2 text-xs font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">{cards.length}</span>
                  </div>
                  <div className="flex max-h-[420px] flex-col gap-2 overflow-y-auto">
                    {cards.length === 0 && <p className="px-2 py-6 text-center text-xs text-slate-400">Empty</p>}
                    {cards.map((it) => <FlowCard key={it.item_id} it={it} buyer_of={buyer_of} go={go} />)}
                  </div>
                </div>
              )
            })}
          </div>
        </LayoutGroup>
      </section>
    </div>
  )
}

function FlowCard({ it, buyer_of, go }: { it: approval_item; buyer_of: ReturnType<typeof useStore>['buyer_of']; go: go_fn }) {
  const b = buyer_of(it.buyer_id)
  if (!b) return null
  const open = () => (it.status === 'sent' || it.status === 'replied')
    ? go({ screen: 'buyers', buyer_id: b.buyer_id })
    : go({ screen: 'approvals', item_id: it.item_id, filter: it.status === 'approved_to_send' ? 'approved_to_send' : 'all' })
  return (
    <motion.button layout layoutId={it.item_id} onClick={open} transition={{ type: 'spring', stiffness: 380, damping: 34 }}
      className="rounded-xl bg-white p-3 text-left shadow-sm ring-1 ring-slate-200/80 hover:ring-brand-600/40 dark:bg-[#16231e] dark:ring-white/5">
      <div className="flex items-center gap-2">
        <Avatar name={b.contact_name} size="sm" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold"><Flag code={b.country} /> {b.company_name}</p>
          <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">{b.contact_name} · {b.contact_title}</p>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap gap-1">
        <EmailTypeChip t={it.email_type} />
        <ChatgptChip r={it.chatgpt_result} />
        <EmailCount n={b.emails_sent_count} />
      </div>
    </motion.button>
  )
}
