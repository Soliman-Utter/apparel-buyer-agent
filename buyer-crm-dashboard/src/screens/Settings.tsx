import { useState, type ReactNode } from 'react'
import { useStore } from '../store'
import { Card, Chip, Switch } from '../components/ui/misc'
import { Button } from '../components/ui/button'
import { ConfirmDialog } from '../components/ui/dialog'
import { useToast } from '../components/toast'

function Row({ title, text, children }: { title: string; text?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center">
      <div className="flex-1">
        <p className="text-sm font-semibold">{title}</p>
        {text && <div className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{text}</div>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

const input = 'h-10 rounded-xl bg-white px-3 text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-600/40 dark:bg-white/5 dark:ring-white/10'

export function Settings() {
  const { state, dispatch, reset } = useStore()
  const toast = useToast()
  const s = state.settings
  const set = (patch: Partial<typeof s>) => dispatch({ type: 'update_settings', patch })
  const [confirmReset, setConfirmReset] = useState(false)

  return (
    <div className="max-w-3xl space-y-4">
      <Card className="divide-y divide-slate-100 dark:divide-white/5">
        <Row title="Follow-up interval" text={<>Days between the last email and the next follow-up. {!s.follow_up_interval_confirmed && <Chip tone="amber">placeholder – please confirm</Chip>}</>}>
          <div className="flex items-center gap-2">
            <input type="number" min={1} max={60} value={s.follow_up_interval_days} aria-label="Follow-up interval in days"
              onChange={(e) => set({ follow_up_interval_days: Math.max(1, Math.min(60, Number(e.target.value) || 1)), follow_up_interval_confirmed: false })}
              className={`${input} w-20`} />
            <span className="text-sm text-slate-500">days</span>
            {!s.follow_up_interval_confirmed && <Button size="sm" onClick={() => { set({ follow_up_interval_confirmed: true }); toast('Follow-up interval confirmed') }}>Confirm</Button>}
          </div>
        </Row>
        <Row title="Send-window advice" text="Shown on each email in the buyer's local time, Monday to Friday. Advice only – nothing is scheduled.">
          <div className="flex items-center gap-2">
            <input type="time" value={s.send_window_start} aria-label="Window start" onChange={(e) => set({ send_window_start: e.target.value })} className={input} />
            <span className="text-slate-400">–</span>
            <input type="time" value={s.send_window_end} aria-label="Window end" onChange={(e) => set({ send_window_end: e.target.value })} className={input} />
          </div>
        </Row>
        <Row title="ChatGPT review button" text="Off by default. When off, the “Check with ChatGPT” button shows “Review budget not approved”. Phase 1 never calls ChatGPT either way.">
          <Switch id="gpt" label="ChatGPT review" checked={s.chatgpt_review_enabled} onChange={(v) => set({ chatgpt_review_enabled: v })} />
        </Row>
        <Row title="Dark mode">
          <Switch id="dark" label="Dark mode" checked={s.dark_mode} onChange={(v) => set({ dark_mode: v })} />
        </Row>
      </Card>

      <Card className="p-4">
        <p className="text-sm font-semibold">Safety (fixed)</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
          <li>This dashboard never sends, schedules or forwards any email or LinkedIn message.</li>
          <li>Approve only records your decision. You send from soliman@uttersourcing.com yourself, then press “Mark as sent”.</li>
          <li>Phase 1 uses invented demo data and stores decisions only in this browser.</li>
          <li>No n8n workflow, data table, sheet or mailbox is touched. No paid service is called.</li>
        </ul>
        <Button variant="danger" className="mt-4" onClick={() => setConfirmReset(true)}>Reset demo data</Button>
      </Card>

      <ConfirmDialog open={confirmReset} onOpenChange={setConfirmReset} title="Reset demo data?"
        description="All demo decisions in this browser are cleared and the demo buyers are loaded again." confirm_label="Reset" tone="danger"
        onConfirm={() => { reset(); toast('Demo data reset', 'info') }} />
    </div>
  )
}
