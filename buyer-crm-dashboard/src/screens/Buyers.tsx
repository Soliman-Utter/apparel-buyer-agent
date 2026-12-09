import { Search, ShieldCheck, ShieldX, Users } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useStore } from '../store'
import { Avatar, Card, Chip, Empty, Flag, Select } from '../components/ui/misc'
import { Sheet } from '../components/ui/dialog'
import { Button } from '../components/ui/button'
import { EmailCount, EmailTypeChip, FollowUpChip, StatusChip } from '../components/chips'
import { follow_up_info, is_open } from '../lib/followup'
import { CATEGORY_LABEL, cn, fit_ratio } from '../lib/utils'
import { COUNTRIES, fmt_dhaka } from '../lib/time'
import type { buyer, category } from '../types'

type stage = 'not_contacted' | 'in_sequence' | 'replied' | 'stopped'
const STAGE_LABEL: Record<stage, string> = { not_contacted: 'Not contacted', in_sequence: 'In sequence', replied: 'Replied', stopped: 'Stopped' }

export function Buyers({ open_buyer }: { open_buyer?: string }) {
  const { state, dispatch } = useStore()
  const [q, setQ] = useState('')
  const [ctry, setCtry] = useState('all')
  const [cat, setCat] = useState('all')
  const [stg, setStg] = useState('all')
  const [fit, setFit] = useState('all')
  const [openId, setOpenId] = useState<string | null>(open_buyer ?? null)
  useEffect(() => { if (open_buyer) setOpenId(open_buyer) }, [open_buyer])

  const stage_of = (b: buyer): stage => {
    if (b.replied) return 'replied'
    if (b.emails_sent_count === 0) return 'not_contacted'
    return follow_up_info(b, state.items, state.settings).status === 'stopped' ? 'stopped' : 'in_sequence'
  }

  const list = useMemo(() => state.buyers.filter((b) => {
    const needle = q.trim().toLowerCase()
    if (needle && ![b.company_name, b.contact_name, b.email].join(' ').toLowerCase().includes(needle)) return false
    if (ctry !== 'all' && b.country !== ctry) return false
    if (cat !== 'all' && !b.categories.includes(cat as category)) return false
    if (stg !== 'all' && stage_of(b) !== stg) return false
    const r = fit_ratio(b.fit_score_display)
    if (fit === '80' && r < 0.8) return false
    if (fit === '70' && r < 0.7) return false
    if (fit === 'lt70' && r >= 0.7) return false
    return true
  }), // eslint-disable-next-line react-hooks/exhaustive-deps
  [state.buyers, state.items, q, ctry, cat, stg, fit])

  const current = state.buyers.find((b) => b.buyer_id === openId)
  const used_countries = [...new Set(state.buyers.map((b) => b.country))]

  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-[1fr_repeat(4,170px)]">
        <label className="relative block sm:col-span-2 lg:col-span-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <span className="sr-only">Search buyers</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search buyers"
            className="h-10 w-full rounded-xl bg-white pl-9 pr-3 text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-600/40 dark:bg-white/5 dark:ring-white/10" />
        </label>
        <Select label="Country" value={ctry} onChange={setCtry} options={[{ value: 'all', label: 'All countries' }, ...used_countries.map((c) => ({ value: c, label: `${COUNTRIES[c]?.flag ?? ''} ${COUNTRIES[c]?.name ?? c}` }))]} />
        <Select label="Product category" value={cat} onChange={setCat} options={[{ value: 'all', label: 'All categories' }, ...Object.entries(CATEGORY_LABEL).map(([v, l]) => ({ value: v, label: l }))]} />
        <Select label="Stage" value={stg} onChange={setStg} options={[{ value: 'all', label: 'All stages' }, ...Object.entries(STAGE_LABEL).map(([v, l]) => ({ value: v, label: l }))]} />
        <Select label="Fit score" value={fit} onChange={setFit} options={[{ value: 'all', label: 'Any fit score' }, { value: '80', label: 'Fit 80%+' }, { value: '70', label: 'Fit 70%+' }, { value: 'lt70', label: 'Fit below 70%' }]} />
      </div>

      <Card className="overflow-hidden">
        {list.length === 0 ? <Empty icon={<Users />} title="No buyers match these filters" /> : (
          <ul className="divide-y divide-slate-100 dark:divide-white/5">
            {list.map((b) => {
              const st = stage_of(b)
              const new_reply = state.messages.some((m) => m.buyer_id === b.buyer_id && m.is_new)
              return (
                <li key={b.buyer_id}>
                  <button onClick={() => setOpenId(b.buyer_id)} className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-white/5">
                    <Avatar name={b.contact_name} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold"><Flag code={b.country} /> {b.company_name}
                        {new_reply && <Chip tone="violet" className="ml-2">New reply</Chip>}</p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">{b.contact_name} · {b.contact_title}</p>
                    </div>
                    <div className="hidden flex-wrap justify-end gap-1 sm:flex">
                      {b.categories.map((k) => <Chip key={k}>{CATEGORY_LABEL[k]}</Chip>)}
                    </div>
                    <Chip tone="green">{b.fit_score_display}</Chip>
                    <Chip tone={st === 'replied' ? 'violet' : st === 'stopped' ? 'grey' : st === 'in_sequence' ? 'mint' : 'sky'} className="hidden sm:inline-flex">{STAGE_LABEL[st]}</Chip>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </Card>

      <Sheet open={!!current} onOpenChange={(v) => !v && setOpenId(null)} title={current?.company_name ?? ''}>
        {current && (() => {
          const info = follow_up_info(current, state.items, state.settings)
          const timeline = state.items
            .filter((i) => i.buyer_id === current.buyer_id && i.status !== 'rejected')
            .map((i) => ({ at: i.sent_at ?? i.created_at, kind: 'item' as const, item: i }))
            .concat(state.messages.filter((m) => m.buyer_id === current.buyer_id).map((m) => ({ at: m.received_at, kind: 'reply' as const, msg: m })) as never[])
            .sort((a, b) => b.at.localeCompare(a.at)) as ({ at: string; kind: 'item'; item: (typeof state.items)[number] } | { at: string; kind: 'reply'; msg: (typeof state.messages)[number] })[]
          const has_new = state.messages.some((m) => m.buyer_id === current.buyer_id && m.is_new)
          return (
            <div className="space-y-4">
              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <Avatar name={current.contact_name} size="lg" />
                  <div className="min-w-0">
                    <p className="font-bold">{current.contact_name}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{current.contact_title}</p>
                    <p className="truncate text-sm text-slate-500">{current.email}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <Chip><Flag code={current.country} withName /></Chip>
                  <Chip tone="green">Fit {current.fit_score_display}</Chip>
                  {current.email_verified ? <Chip tone="mint" icon={<ShieldCheck />}>Verified</Chip> : <Chip tone="red" icon={<ShieldX />}>Not verified</Chip>}
                  <EmailCount n={current.emails_sent_count} />
                  {current.emails_sent_count > 0 && <FollowUpChip s={info.status} text={info.reason} />}
                  {current.categories.map((k) => <Chip key={k}>{CATEGORY_LABEL[k]}</Chip>)}
                </div>
                {has_new && <Button className="mt-3 w-full" variant="outline" onClick={() => dispatch({ type: 'mark_replies_read', buyer_id: current.buyer_id })}>Mark replies as reviewed</Button>}
              </Card>
              <div>
                <h3 className="mb-2 text-sm font-bold">Email timeline</h3>
                <ol className="space-y-2">
                  {timeline.map((t, idx) => t.kind === 'reply' ? (
                    <li key={idx}><Card className={cn('border-l-4 border-violet-400 p-3', t.msg.is_new && 'ring-violet-300')}>
                      <p className="text-xs text-slate-400">{fmt_dhaka(t.at)} · Buyer replied {t.msg.is_new && <Chip tone="violet" className="ml-1">New</Chip>}</p>
                      <p className="text-sm font-semibold">{t.msg.subject}</p>
                      <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-200">{t.msg.body}</p>
                    </Card></li>
                  ) : (
                    <li key={idx}><Card className={cn('p-3', is_open(t.item) && 'border-l-4 border-amber-400')}>
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
                        {fmt_dhaka(t.at)} · <EmailTypeChip t={t.item.email_type} /> <StatusChip s={t.item.status} />
                      </div>
                      <p className="mt-1 text-sm font-semibold">{t.item.subject}</p>
                      <p className="mt-1 line-clamp-3 whitespace-pre-wrap text-sm text-slate-600 dark:text-slate-300">{t.item.body}</p>
                    </Card></li>
                  ))}
                  {timeline.length === 0 && <p className="text-sm text-slate-500">No emails yet.</p>}
                </ol>
              </div>
            </div>
          )
        })()}
      </Sheet>
    </div>
  )
}
