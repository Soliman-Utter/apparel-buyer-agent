import { motion } from 'framer-motion'
import { CalendarClock, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useStore } from '../store'
import { Avatar, Card, Chip, Empty, Flag } from '../components/ui/misc'
import { Button } from '../components/ui/button'
import { ConfirmDialog } from '../components/ui/dialog'
import { EmailCount, FollowUpChip } from '../components/chips'
import { useToast } from '../components/toast'
import { follow_up_info, plan_follow_ups } from '../lib/followup'
import { fmt_dhaka } from '../lib/time'
import type { go_fn } from '../nav'

const ORDER = { overdue: 0, due_soon: 1, on_track: 2, stopped: 3 } as const

export function FollowUps({ go }: { go: go_fn }) {
  const { state, dispatch } = useStore()
  const toast = useToast()
  const [open, setOpen] = useState(false)
  const s = state.settings

  const rows = useMemo(() => state.buyers
    .filter((b) => b.emails_sent_count > 0)
    .map((b) => ({ b, info: follow_up_info(b, state.items, s) }))
    .sort((x, y) => ORDER[x.info.status] - ORDER[y.info.status] || (x.info.days ?? 99) - (y.info.days ?? 99)),
  [state.buyers, state.items, s])

  const plan = useMemo(() => plan_follow_ups(state.buyers, state.items, s), [state.buyers, state.items, s])
  const sk = plan.skipped
  const skipped_parts = [
    sk.replied && `buyer replied (${sk.replied})`,
    sk.max_emails && `4 emails reached (${sk.max_emails})`,
    sk.max_follow_ups && `2 follow-ups sent (${sk.max_follow_ups})`,
    sk.no_verified_email && `no verified email (${sk.no_verified_email})`,
    sk.draft_open && `draft already open (${sk.draft_open})`,
  ].filter(Boolean) as string[]
  const skipped_total = sk.replied + sk.max_emails + sk.max_follow_ups + sk.no_verified_email + sk.draft_open

  return (
    <div className="space-y-4">
      <Card className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <div className="flex-1">
          <p className="text-sm font-bold">Follow-up rules</p>
          <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
            Next follow-up {s.follow_up_interval_days} days after the last email
            {!s.follow_up_interval_confirmed && <Chip tone="amber" className="ml-1.5">placeholder – confirm in Settings</Chip>}.
            Stops when the buyer replies, after 2 follow-ups, or at 4 emails in total.
          </p>
        </div>
        <Button size="lg" onClick={() => setOpen(true)}><Sparkles /> Prepare follow-up drafts</Button>
      </Card>

      {rows.length === 0 ? <Card><Empty icon={<CalendarClock />} title="No contacted buyers yet" /></Card> : (
        <>
          {/* phone: cards */}
          <div className="space-y-2 md:hidden">
            {rows.map(({ b, info }) => (
              <motion.button layout key={b.buyer_id} onClick={() => go({ screen: 'buyers', buyer_id: b.buyer_id })} className="w-full text-left">
                <Card className="flex items-center gap-3 p-3">
                  <Avatar name={b.contact_name} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold"><Flag code={b.country} /> {b.company_name}</p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">{b.contact_name} · last email {b.last_email_at ? fmt_dhaka(b.last_email_at, false) : '—'}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1"><FollowUpChip s={info.status} text={info.reason} /><EmailCount n={b.emails_sent_count} /></div>
                  </div>
                </Card>
              </motion.button>
            ))}
          </div>
          {/* desktop: table */}
          <Card className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <tr className="border-b border-slate-100 dark:border-white/5">
                  {['Company', 'Contact', 'Country', 'First email', 'Last email', 'Emails sent', 'Reply', 'Next follow-up due', 'Status'].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {rows.map(({ b, info }) => (
                  <tr key={b.buyer_id} onClick={() => go({ screen: 'buyers', buyer_id: b.buyer_id })} className="cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5">
                    <td className="px-4 py-3 font-semibold">{b.company_name}</td>
                    <td className="px-4 py-3"><div className="flex items-center gap-2"><Avatar name={b.contact_name} size="sm" /><span>{b.contact_name}</span></div></td>
                    <td className="px-4 py-3"><Flag code={b.country} withName /></td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{b.first_email_at ? fmt_dhaka(b.first_email_at, false) : '—'}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{b.last_email_at ? fmt_dhaka(b.last_email_at, false) : '—'}</td>
                    <td className="px-4 py-3"><EmailCount n={b.emails_sent_count} /></td>
                    <td className="px-4 py-3">{b.replied ? <Chip tone="violet">Replied</Chip> : <span className="text-slate-400">No reply</span>}</td>
                    <td className="px-4 py-3 font-medium">{info.next_due ? fmt_dhaka(info.next_due, false) : '—'}</td>
                    <td className="px-4 py-3"><FollowUpChip s={info.status} text={info.reason} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </>
      )}

      <ConfirmDialog open={open} onOpenChange={setOpen}
        title={plan.prepare.length ? `Prepare ${plan.prepare.length} follow-up draft${plan.prepare.length === 1 ? '' : 's'} for approval?` : 'No follow-ups to prepare'}
        description={`${skipped_total ? `${skipped_total} skipped: ${skipped_parts.join(', ')}. ` : ''}Drafts go to your Approvals list. Nothing is sent.`}
        confirm_label={plan.prepare.length ? 'Prepare drafts' : 'OK'}
        onConfirm={() => {
          if (!plan.prepare.length) return
          dispatch({ type: 'prepare_follow_ups' })
          toast(`${plan.prepare.length} follow-up draft${plan.prepare.length === 1 ? '' : 's'} added to Approvals`)
          go({ screen: 'approvals', filter: 'follow_up' })
        }}>
        {plan.prepare.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {plan.prepare.map(({ buyer: b, email_type }) => (
              <li key={b.buyer_id} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-sm dark:bg-white/5">
                <Flag code={b.country} /> <span className="truncate font-medium">{b.company_name}</span>
                <Chip tone="grey" className="ml-auto">{email_type === 'follow_up_1' ? 'Follow-up 1' : 'Follow-up 2'}</Chip>
              </li>
            ))}
          </ul>
        )}
      </ConfirmDialog>
    </div>
  )
}
