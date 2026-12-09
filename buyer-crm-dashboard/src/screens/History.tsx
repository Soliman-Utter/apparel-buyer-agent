import { Download, History as HistoryIcon } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useStore } from '../store'
import { Card, Chip, Empty, Flag, Select, type chip_tone } from '../components/ui/misc'
import { Button } from '../components/ui/button'
import { csv_escape } from '../lib/utils'
import { fmt_dhaka } from '../lib/time'
import type { decision_log } from '../types'

const DECISION: Record<decision_log['decision'], { label: string; tone: chip_tone }> = {
  approve: { label: 'Approved', tone: 'mint' },
  needs_correction: { label: 'Needs correction', tone: 'amber' },
  reject: { label: 'Rejected', tone: 'red' },
  marked_sent: { label: 'Marked sent', tone: 'grey' },
}

export function History() {
  const { state, buyer_of } = useStore()
  const [d, setD] = useState('all')
  const [q, setQ] = useState('')

  const rows = useMemo(() => state.logs
    .map((l) => {
      const it = state.items.find((i) => i.item_id === l.item_id)
      const b = it ? buyer_of(it.buyer_id) : undefined
      const sent = state.logs.find((x) => x.item_id === l.item_id && x.decision === 'marked_sent')
      return { l, it, b, sent_at: sent?.decided_at ?? null }
    })
    .filter((r) => d === 'all' || r.l.decision === d)
    .filter((r) => !q.trim() || [r.b?.company_name, r.it?.subject, r.l.note].join(' ').toLowerCase().includes(q.trim().toLowerCase())),
  [state.logs, state.items, buyer_of, d, q])

  const export_csv = () => {
    const header = ['decided_at_dhaka', 'item_id', 'company', 'subject', 'version', 'decision', 'note', 'marked_sent_at_dhaka']
    const lines = rows.map((r) => [fmt_dhaka(r.l.decided_at), r.l.item_id, r.b?.company_name ?? '', r.it?.subject ?? '', r.l.version, r.l.decision, r.l.note, r.sent_at ? fmt_dhaka(r.sent_at) : ''].map(csv_escape).join(','))
    const blob = new Blob([[header.join(','), ...lines].join('\n')], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `decision-history-demo-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search company, subject or note" aria-label="Search history"
          className="h-10 flex-1 rounded-xl bg-white px-3 text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-600/40 dark:bg-white/5 dark:ring-white/10" />
        <Select label="Decision" value={d} onChange={setD} className="sm:w-52" options={[{ value: 'all', label: 'All decisions' }, ...Object.entries(DECISION).map(([v, x]) => ({ value: v, label: x.label }))]} />
        <Button variant="outline" onClick={export_csv}><Download /> Export CSV</Button>
      </div>
      <Card className="overflow-x-auto">
        {rows.length === 0 ? <Empty icon={<HistoryIcon />} title="No decisions yet" /> : (
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <tr className="border-b border-slate-100 dark:border-white/5">
                {['Date & time (Dhaka)', 'Item', 'Version', 'Decision', 'Note', 'Marked sent'].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {rows.map(({ l, it, b, sent_at }) => (
                <tr key={l.log_id}>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-300">{fmt_dhaka(l.decided_at)}</td>
                  <td className="px-4 py-3"><p className="font-semibold">{b && <Flag code={b.country} />} {b?.company_name ?? l.item_id}</p><p className="text-xs text-slate-500">{it?.subject}</p></td>
                  <td className="px-4 py-3">V{l.version}</td>
                  <td className="px-4 py-3"><Chip tone={DECISION[l.decision].tone}>{DECISION[l.decision].label}</Chip></td>
                  <td className="max-w-[260px] px-4 py-3 text-slate-600 dark:text-slate-300">{l.note || '—'}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-300">{sent_at ? fmt_dhaka(sent_at) : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  )
}
