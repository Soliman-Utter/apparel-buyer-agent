import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft, Bot, Check, Clock, Copy, History as HistoryIcon, Inbox, MailCheck, PenLine, Search, Send, ShieldCheck, ShieldX, X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { approval_valid, approve_block_reason, useStore } from '../store'
import { Avatar, Card, Chip, Empty, Flag } from '../components/ui/misc'
import { Button } from '../components/ui/button'
import { ConfirmDialog, Modal } from '../components/ui/dialog'
import { ChatgptChip, EmailCount, EmailTypeChip, StatusChip } from '../components/chips'
import { useToast } from '../components/toast'
import { is_pending } from '../lib/followup'
import { CATEGORY_LABEL, cn, SIGNATURE } from '../lib/utils'
import { country, fmt_dhaka, fmt_in, next_send_window, time_ago, DHAKA_TZ } from '../lib/time'
import type { approval_item, approval_version } from '../types'
import type { approvals_filter } from '../nav'

const FILTERS: { id: approvals_filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'first_email', label: 'First email' },
  { id: 'follow_up', label: 'Follow-up' },
  { id: 'buyer_reply', label: 'Buyer reply' },
  { id: 'needs_correction', label: 'Needs correction' },
  { id: 'approved_to_send', label: 'Approved – to send' },
]

function matches(it: approval_item, f: approvals_filter) {
  if (f === 'approved_to_send') return it.status === 'approved_to_send'
  if (!is_pending(it)) return false
  if (f === 'all') return true
  if (f === 'needs_correction') return it.status === 'needs_correction'
  if (f === 'first_email') return it.email_type === 'first_email'
  if (f === 'follow_up') return it.email_type === 'follow_up_1' || it.email_type === 'follow_up_2'
  return it.email_type === 'buyer_reply_response'
}

export function Approvals({ initial_filter, initial_item }: { initial_filter?: approvals_filter; initial_item?: string }) {
  const { state, buyer_of } = useStore()
  const [filter, setFilter] = useState<approvals_filter>(initial_filter ?? 'all')
  const [q, setQ] = useState('')
  const [selected, setSelected] = useState<string | null>(initial_item ?? null)

  useEffect(() => { if (initial_filter) setFilter(initial_filter) }, [initial_filter])
  useEffect(() => { if (initial_item) setSelected(initial_item) }, [initial_item])

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return state.items
      .filter((it) => matches(it, filter))
      .filter((it) => {
        if (!needle) return true
        const b = buyer_of(it.buyer_id)
        return [it.subject, it.body, b?.company_name, b?.contact_name].join(' ').toLowerCase().includes(needle)
      })
      .sort((a, b) => a.created_at.localeCompare(b.created_at))
  }, [state.items, filter, q, buyer_of])

  const counts = useMemo(() => Object.fromEntries(FILTERS.map((f) => [f.id, state.items.filter((i) => matches(i, f.id)).length])) as Record<approvals_filter, number>, [state.items])

  const current = state.items.find((i) => i.item_id === selected) ?? null
  // On desktop, open the first item automatically.
  useEffect(() => {
    if (!selected && list.length && window.matchMedia('(min-width: 1024px)').matches) setSelected(list[0]!.item_id)
  }, [selected, list])

  return (
    <div className="grid gap-4 lg:grid-cols-[380px_minmax(0,1fr)]">
      <div className={cn('min-w-0 space-y-3', current && 'hidden lg:block')}>
        <label className="relative block">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <span className="sr-only">Search</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search company, contact or text"
            className="h-11 w-full rounded-xl bg-white pl-9 pr-3 text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-600/40 dark:bg-white/5 dark:ring-white/10" />
        </label>
        <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
          {FILTERS.map((f) => (
            <button key={f.id} onClick={() => setFilter(f.id)}
              className={cn('relative shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors',
                filter === f.id ? 'text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 dark:bg-white/5 dark:text-slate-300 dark:ring-white/10')}>
              {filter === f.id && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-brand-700" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <span className="relative">{f.label} <span className="opacity-70">{counts[f.id]}</span></span>
            </button>
          ))}
        </div>
        <Card className="overflow-hidden">
          {list.length === 0 ? (
            <Empty icon={<Inbox />} title="Nothing here" text={filter === 'approved_to_send' ? 'No approved emails are waiting for you to send.' : 'No emails are waiting for a decision.'} />
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-white/5">
              <AnimatePresence initial={false}>
                {list.map((it) => {
                  const b = buyer_of(it.buyer_id)
                  if (!b) return null
                  const active = it.item_id === selected
                  return (
                    <motion.li key={it.item_id} layout initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24, height: 0 }}>
                      <button onClick={() => setSelected(it.item_id)}
                        className={cn('flex w-full gap-3 px-4 py-3.5 text-left transition-colors', active ? 'bg-brand-50 dark:bg-brand-700/15' : 'hover:bg-slate-50 dark:hover:bg-white/5')}>
                        <Avatar name={b.contact_name} />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-sm font-semibold"><Flag code={b.country} /> {b.company_name}</p>
                            <span className="ml-auto shrink-0 text-[11px] text-slate-400" title="Waiting time">{time_ago(it.created_at)}</span>
                          </div>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">{it.subject} — {it.body.split('\n').find((l) => l && !l.startsWith('Hi '))}</p>
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            <EmailTypeChip t={it.email_type} />
                            {it.status === 'needs_correction' ? <Chip tone="amber">Needs correction</Chip> : <ChatgptChip r={it.chatgpt_result} />}
                            {it.version > 1 && <Chip tone="grey">V{it.version}</Chip>}
                          </div>
                        </div>
                      </button>
                    </motion.li>
                  )
                })}
              </AnimatePresence>
            </ul>
          )}
        </Card>
      </div>

      <div className={cn(!current && 'hidden lg:block')}>
        {current ? <Detail key={current.item_id + current.version + current.status} it={current} onBack={() => setSelected(null)} /> : (
          <Card><Empty icon={<MailCheck />} title="Choose an email" text="Pick an item on the left to read it in full." /></Card>
        )}
      </div>
    </div>
  )
}

function Detail({ it, onBack }: { it: approval_item; onBack: () => void }) {
  const { state, dispatch, buyer_of } = useStore()
  const toast = useToast()
  const b = buyer_of(it.buyer_id)!
  const c = country(b.country)
  const [dialog, setDialog] = useState<null | 'approve' | 'correction' | 'reject' | 'sent'>(null)
  const [old, setOld] = useState<approval_version | null>(null)
  const [draft, setDraft] = useState({ subject: it.subject, body: it.body })
  const block = approve_block_reason(it, b)
  const pending = is_pending(it)
  const window_ = next_send_window(c.tz, state.settings.send_window_start, state.settings.send_window_end)

  type hist = { at: string; kind: 'sent' | 'reply'; title: string; text: string }
  const history: hist[] = [
    ...state.items.filter((x) => x.buyer_id === b.buyer_id && x.sent_at)
      .map((x): hist => ({ at: x.sent_at!, kind: 'sent', title: x.subject, text: x.body })),
    ...state.messages.filter((m) => m.buyer_id === b.buyer_id)
      .map((m): hist => ({ at: m.received_at, kind: 'reply', title: m.subject, text: m.body })),
  ].sort((x, y) => y.at.localeCompare(x.at))

  const copy = async () => {
    const text = `To: ${it.recipient_email}\nSubject: ${it.subject}\n\n${it.body}\n\n${SIGNATURE}`
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    toast('Email copied. Paste it into your mailbox and send it yourself.')
  }

  return (
    <div className="space-y-3 pb-40 lg:pb-0">
      <button onClick={onBack} className="flex items-center gap-1 text-sm font-semibold text-brand-700 lg:hidden dark:text-emerald-300"><ArrowLeft className="size-4" /> Back to list</button>

      {/* Buyer */}
      <Card className="p-4">
        <div className="flex items-start gap-3">
          <Avatar name={b.contact_name} size="lg" />
          <div className="min-w-0 flex-1">
            <p className="text-base font-bold">{b.company_name}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">{b.contact_name} · {b.contact_title}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Chip tone="grey"><Flag code={b.country} withName /></Chip>
              <Chip tone="green">Fit {b.fit_score_display}</Chip>
              {b.email_verified ? <Chip tone="mint" icon={<ShieldCheck />}>Email verified</Chip> : <Chip tone="red" icon={<ShieldX />}>Email not verified</Chip>}
              {b.categories.map((k) => <Chip key={k} tone="grey">{CATEGORY_LABEL[k]}</Chip>)}
            </div>
          </div>
          <div className="hidden flex-col items-end gap-1 sm:flex">
            <StatusChip s={it.status} />
            <span className="text-[11px] text-slate-400">V{it.version} · {it.content_fingerprint}</span>
          </div>
        </div>
      </Card>

      {/* Correction note + rewrite */}
      {it.status === 'needs_correction' && (
        <Card className="border-l-4 border-amber-400 p-4">
          <p className="flex items-center gap-2 text-sm font-bold text-amber-800 dark:text-amber-300"><PenLine className="size-4" /> Returned for correction (now V{it.version})</p>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">“{it.correction_note}”</p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Claude rewrites this draft. In this demo you can edit it here, then it goes back to “Awaiting approval”.</p>
          <input value={draft.subject} onChange={(e) => setDraft({ ...draft, subject: e.target.value })} aria-label="Subject"
            className="mt-3 h-10 w-full rounded-xl bg-slate-50 px-3 text-sm ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10" />
          <textarea value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} rows={9} aria-label="Message"
            className="mt-2 w-full rounded-xl bg-slate-50 p-3 text-sm leading-relaxed ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10" />
          <Button className="mt-2" onClick={() => { dispatch({ type: 'save_rewrite', item_id: it.item_id, subject: draft.subject, body: draft.body }); toast(`V${it.version} saved and back in the approval queue`) }}>
            Save rewrite as V{it.version}
          </Button>
        </Card>
      )}

      {/* The email exactly as it will be sent */}
      <Card className="overflow-hidden">
        <div className="space-y-1.5 border-b border-slate-100 px-4 py-3 text-sm dark:border-white/5">
          <div className="flex flex-wrap items-center gap-2"><span className="w-16 text-xs font-semibold text-slate-400">To</span><span className="font-medium">{it.recipient_email}</span><EmailTypeChip t={it.email_type} /></div>
          <div className="flex items-center gap-2"><span className="w-16 text-xs font-semibold text-slate-400">Subject</span><span className="font-semibold">{it.subject}</span></div>
          <div className="flex items-center gap-2"><span className="w-16 text-xs font-semibold text-slate-400">From</span><span className="text-slate-600 dark:text-slate-300">soliman@uttersourcing.com (you send it)</span></div>
        </div>
        <div className="whitespace-pre-wrap px-4 py-4 text-[15px] leading-relaxed">{it.body}</div>
        <div className="whitespace-pre-wrap border-t border-dashed border-slate-200 px-4 py-3 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">{SIGNATURE}</div>
      </Card>

      <div className="grid gap-3 xl:grid-cols-2">
        {/* ChatGPT review */}
        <Card className="p-4">
          <div className="flex items-center gap-2"><Bot className="size-4 text-slate-500" /><h3 className="text-sm font-bold">ChatGPT review</h3><span className="ml-auto"><ChatgptChip r={it.chatgpt_result} /></span></div>
          {it.chatgpt_result === 'not_checked' ? (
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Not checked.</p>
          ) : (
            <>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{it.chatgpt_comments || 'No comments.'}</p>
              {it.chatgpt_reviewed_at && <p className="mt-2 text-xs text-slate-400">Reviewed {fmt_dhaka(it.chatgpt_reviewed_at)} (Dhaka)</p>}
            </>
          )}
        </Card>

        {/* Send window */}
        <Card className="p-4">
          <div className="flex items-center gap-2"><Clock className="size-4 text-slate-500" /><h3 className="text-sm font-bold">Suggested send window</h3><Chip tone="grey" className="ml-auto">advice only</Chip></div>
          {window_ ? (
            <>
              <p className="mt-2 text-sm">
                <span className="font-semibold">{fmt_in(c.tz, window_.start, { weekday: 'short', day: '2-digit', month: 'short' })}, {state.settings.send_window_start}–{state.settings.send_window_end}</span>
                <span className="text-slate-500 dark:text-slate-400"> {c.name} time</span>
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                = {fmt_in(DHAKA_TZ, window_.start, { weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })}–{fmt_in(DHAKA_TZ, window_.end, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })} in Dhaka
                {window_.open_now && <span className="ml-1 font-semibold text-emerald-600 dark:text-emerald-400">· open now</span>}
              </p>
            </>
          ) : <p className="mt-2 text-sm text-slate-500">No window found.</p>}
        </Card>
      </div>

      {/* Contact history */}
      <Card className="p-4">
        <div className="flex items-center gap-2"><HistoryIcon className="size-4 text-slate-500" /><h3 className="text-sm font-bold">Contact history</h3><span className="ml-auto flex items-center gap-1 text-xs text-slate-500">emails sent: <EmailCount n={b.emails_sent_count} /></span></div>
        {history.length === 0 ? <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">No earlier emails with this buyer.</p> : (
          <ol className="mt-3 space-y-3 border-l-2 border-slate-100 pl-4 dark:border-white/10">
            {history.map((h, i) => (
              <li key={i} className="relative">
                <span className={cn('absolute -left-[21px] top-1.5 size-2.5 rounded-full ring-2 ring-white dark:ring-[#141f1b]', h.kind === 'reply' ? 'bg-violet-500' : 'bg-brand-600')} />
                <p className="text-xs text-slate-400">{fmt_dhaka(h.at)} · {h.kind === 'reply' ? 'Buyer replied' : 'You sent'}</p>
                <p className="text-sm font-semibold">{h.title}</p>
                <p className="line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{h.text}</p>
              </li>
            ))}
          </ol>
        )}
      </Card>

      {/* Version history */}
      {it.previous_versions.length > 0 && (
        <Card className="p-4">
          <h3 className="text-sm font-bold">Version history</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {it.previous_versions.map((v) => (
              <Button key={v.version} size="sm" variant="outline" onClick={() => setOld(v)}>V{v.version} (read-only)</Button>
            ))}
            <Chip tone="green">V{it.version} current</Chip>
          </div>
        </Card>
      )}

      {/* Action bar */}
      <div className="fixed inset-x-0 bottom-[60px] z-30 border-t border-slate-200 bg-white/95 p-3 backdrop-blur md:bottom-0 md:left-[84px] lg:static lg:rounded-2xl lg:border lg:p-3 dark:border-white/10 dark:bg-[#141f1b]/95">
        {pending && (
          <>
            {block && <p className="mb-2 text-center text-xs font-semibold text-amber-700 dark:text-amber-300">{block}</p>}
            <div className="grid grid-cols-3 gap-2">
              <Button size="lg" disabled={!!block} onClick={() => setDialog('approve')}><Check /> Approve</Button>
              <Button size="lg" variant="amber" disabled={it.status === 'needs_correction'} onClick={() => setDialog('correction')}><PenLine /> <span className="sm:hidden">Correction</span><span className="hidden sm:inline">Needs correction</span></Button>
              <Button size="lg" variant="danger" onClick={() => setDialog('reject')}><X /> Reject</Button>
            </div>
            <Button variant="ghost" size="sm" className="mt-2 w-full" disabled={!state.settings.chatgpt_review_enabled}
              onClick={() => toast('Demo: no ChatGPT call is made in Phase 1.', 'info')}>
              <Bot /> {state.settings.chatgpt_review_enabled ? 'Check with ChatGPT' : 'Check with ChatGPT — Review budget not approved'}
            </Button>
          </>
        )}
        {it.status === 'approved_to_send' && (
          <>
            <p className={cn('mb-2 flex items-center justify-center gap-1 text-xs font-semibold', approval_valid(it) ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-600')}>
              {approval_valid(it) ? <><ShieldCheck className="size-3.5" /> Approved V{it.approved_version} – content unchanged</> : 'Approval no longer valid – content changed'}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button size="lg" variant="outline" onClick={copy}><Copy /> Copy email</Button>
              <Button size="lg" disabled={!approval_valid(it)} onClick={() => setDialog('sent')}><Send /> Mark as sent</Button>
            </div>
          </>
        )}
        {!pending && it.status !== 'approved_to_send' && <p className="text-center text-sm text-slate-500"><StatusChip s={it.status} /></p>}
      </div>

      <ConfirmDialog open={dialog === 'approve'} onOpenChange={(v) => !v && setDialog(null)}
        title={`Approve V${it.version}?`}
        description={`This approves only this exact version for ${b.contact_name} at ${b.company_name}. Nothing is sent — you send it yourself afterwards.`}
        confirm_label="Approve"
        onConfirm={() => { dispatch({ type: 'approve', item_id: it.item_id }); toast('Approved – now in “Approved – ready to send”') }}>
        {it.chatgpt_result !== 'approved' && <p className="mt-3 rounded-xl bg-amber-50 p-3 text-xs font-medium text-amber-800 dark:bg-amber-500/10 dark:text-amber-200">ChatGPT result: {it.chatgpt_result === 'not_checked' ? 'not checked' : 'needs changes'}.</p>}
      </ConfirmDialog>
      <ConfirmDialog open={dialog === 'correction'} onOpenChange={(v) => !v && setDialog(null)}
        title="Return for correction?" description={`Creates V${it.version + 1}. Any earlier approval of this email becomes invalid.`}
        confirm_label="Send back" tone="amber" note={{ label: 'What should change?', required: true, placeholder: 'e.g. Mention the product by name; shorter question.' }}
        onConfirm={(n) => { dispatch({ type: 'needs_correction', item_id: it.item_id, note: n }); toast(`Returned for correction – now V${it.version + 1}`, 'info') }} />
      <ConfirmDialog open={dialog === 'reject'} onOpenChange={(v) => !v && setDialog(null)}
        title="Reject this email?" description="It leaves the queue. Nothing happens to the email and the buyer is not contacted."
        confirm_label="Reject" tone="danger" note={{ label: 'Reason', required: false }}
        onConfirm={(n) => { dispatch({ type: 'reject', item_id: it.item_id, note: n }); toast('Rejected', 'info') }} />
      <ConfirmDialog open={dialog === 'sent'} onOpenChange={(v) => !v && setDialog(null)}
        title="Did you send this email?" description={`Only confirm after you have sent it from soliman@uttersourcing.com to ${it.recipient_email}. The date and time are recorded.`}
        confirm_label="Yes, I sent it"
        onConfirm={() => { dispatch({ type: 'mark_sent', item_id: it.item_id }); toast(`Recorded as sent at ${fmt_dhaka(new Date())} (Dhaka)`) }} />

      <Modal open={!!old} onOpenChange={(v) => !v && setOld(null)} title={old ? `Version ${old.version} (read-only)` : ''}
        description={old?.correction_note ? `Correction note: “${old.correction_note}”` : undefined} className="max-w-lg">
        {old && (
          <div className="mt-3 max-h-[50vh] overflow-y-auto rounded-xl bg-slate-50 p-3 text-sm dark:bg-white/5">
            <p className="font-semibold">{old.subject}</p>
            <p className="mt-2 whitespace-pre-wrap leading-relaxed">{old.body}</p>
            <p className="mt-2 text-xs text-slate-400">{fmt_dhaka(old.created_at)} · {old.content_fingerprint}</p>
          </div>
        )}
      </Modal>
    </div>
  )
}
