import type { approval_item, buyer, email_type, follow_up_status, settings } from '../types'
import { add_days, days_until } from './time'

export const MAX_EMAILS = 4
export const MAX_FOLLOW_UPS = 2

export const PENDING_STATUSES = ['draft_ready', 'chatgpt_reviewed', 'awaiting_approval', 'needs_correction'] as const
export const OPEN_STATUSES = [...PENDING_STATUSES, 'approved_to_send'] as const

export function is_pending(it: approval_item) {
  return (PENDING_STATUSES as readonly string[]).includes(it.status)
}
export function is_open(it: approval_item) {
  return (OPEN_STATUSES as readonly string[]).includes(it.status)
}
export function is_waiting(it: approval_item) {
  return it.status === 'draft_ready' || it.status === 'chatgpt_reviewed' || it.status === 'awaiting_approval'
}

export interface follow_up_info {
  status: follow_up_status
  next_due: Date | null
  days: number | null // Dhaka calendar days until due (negative = overdue)
  follow_ups_sent: number
  reason: string
  stop_reason: 'replied' | 'max_emails' | 'max_follow_ups' | null
}

export function follow_ups_sent(b: buyer, items: approval_item[]) {
  return items.filter(
    (i) => i.buyer_id === b.buyer_id && (i.status === 'sent' || i.status === 'replied') &&
      (i.email_type === 'follow_up_1' || i.email_type === 'follow_up_2'),
  ).length
}

export function follow_up_info(b: buyer, items: approval_item[], s: settings, now = new Date()): follow_up_info {
  const fu = follow_ups_sent(b, items)
  if (b.replied) return { status: 'stopped', next_due: null, days: null, follow_ups_sent: fu, reason: 'Replied – review conversation first', stop_reason: 'replied' }
  if (b.emails_sent_count >= MAX_EMAILS) return { status: 'stopped', next_due: null, days: null, follow_ups_sent: fu, reason: '4 emails reached', stop_reason: 'max_emails' }
  if (fu >= MAX_FOLLOW_UPS) return { status: 'stopped', next_due: null, days: null, follow_ups_sent: fu, reason: '2 follow-ups sent', stop_reason: 'max_follow_ups' }
  if (!b.last_email_at) return { status: 'on_track', next_due: null, days: null, follow_ups_sent: fu, reason: 'Not contacted yet', stop_reason: null }
  const next = add_days(b.last_email_at, s.follow_up_interval_days)
  const days = days_until(next, now)
  const status: follow_up_status = days < 0 ? 'overdue' : days <= 2 ? 'due_soon' : 'on_track'
  const reason = days < 0 ? `Overdue by ${-days} day${days === -1 ? '' : 's'}` : days === 0 ? 'Due today' : `Due in ${days} day${days === 1 ? '' : 's'}`
  return { status, next_due: next, days, follow_ups_sent: fu, reason, stop_reason: null }
}

export function next_follow_up_type(fu_sent: number): email_type | null {
  if (fu_sent === 0) return 'follow_up_1'
  if (fu_sent === 1) return 'follow_up_2'
  return null
}

export interface follow_up_plan {
  prepare: { buyer: buyer; email_type: email_type }[]
  skipped: { replied: number; max_emails: number; max_follow_ups: number; no_verified_email: number; draft_open: number }
}

/** Which buyers get a new follow-up draft. Never sends; only proposes drafts. */
export function plan_follow_ups(buyers: buyer[], items: approval_item[], s: settings, now = new Date()): follow_up_plan {
  const plan: follow_up_plan = { prepare: [], skipped: { replied: 0, max_emails: 0, max_follow_ups: 0, no_verified_email: 0, draft_open: 0 } }
  for (const b of buyers) {
    if (b.emails_sent_count === 0) continue
    const info = follow_up_info(b, items, s, now)
    if (info.stop_reason === 'replied') { plan.skipped.replied++; continue }
    if (info.stop_reason === 'max_emails') { plan.skipped.max_emails++; continue }
    if (info.stop_reason === 'max_follow_ups') { plan.skipped.max_follow_ups++; continue }
    if (info.days == null || info.days > 2) continue // not due yet
    if (items.some((i) => i.buyer_id === b.buyer_id && is_open(i))) { plan.skipped.draft_open++; continue }
    if (!b.email_verified) { plan.skipped.no_verified_email++; continue }
    const t = next_follow_up_type(info.follow_ups_sent)
    if (t) plan.prepare.push({ buyer: b, email_type: t })
  }
  return plan
}

export function follow_up_template(b: buyer, t: email_type, original_subject: string) {
  const first = b.contact_name.split(' ')[0]
  const subject = original_subject.startsWith('Re:') ? original_subject : `Re: ${original_subject}`
  if (t === 'follow_up_2') {
    return {
      subject,
      body: `Hi ${first},\n\nOne last note from me. If woven sourcing is handled by a colleague, I'd be grateful if you could point me to the right person. Thank you either way.`,
    }
  }
  return {
    subject,
    body: `Hi ${first},\n\nA short follow-up to my earlier note. I'd still like to learn whether woven garments sit within your buying area, or whether someone else on your team looks after them.\n\nWould a short reply pointing me in the right direction be possible?`,
  }
}
