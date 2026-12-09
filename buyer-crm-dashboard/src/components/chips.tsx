import { Bot, CircleDashed, CircleCheck, TriangleAlert } from 'lucide-react'
import type { chatgpt_result, email_type, follow_up_status, item_status } from '../types'
import { Chip, type chip_tone } from './ui/misc'
import { EMAIL_TYPE_LABEL } from '../lib/utils'

export function EmailTypeChip({ t }: { t: email_type }) {
  const tone: chip_tone = t === 'first_email' ? 'sky' : t === 'buyer_reply_response' ? 'violet' : 'grey'
  return <Chip tone={tone}>{EMAIL_TYPE_LABEL[t]}</Chip>
}

export function ChatgptChip({ r }: { r: chatgpt_result }) {
  if (r === 'approved') return <Chip tone="mint" icon={<Bot />}>GPT approved</Chip>
  if (r === 'needs_changes') return <Chip tone="amber" icon={<Bot />}>GPT: needs changes</Chip>
  return <Chip tone="grey" icon={<CircleDashed />}>Not checked</Chip>
}

export const STATUS_LABEL: Record<item_status, string> = {
  draft_ready: 'Draft ready',
  chatgpt_reviewed: 'ChatGPT reviewed',
  awaiting_approval: 'Awaiting approval',
  needs_correction: 'Needs correction',
  rejected: 'Rejected',
  approved_to_send: 'Approved – ready to send',
  sent: 'Sent',
  replied: 'Replied',
}

export function StatusChip({ s }: { s: item_status }) {
  const tone: chip_tone =
    s === 'approved_to_send' ? 'mint' : s === 'needs_correction' ? 'amber' : s === 'rejected' ? 'red'
      : s === 'sent' ? 'grey' : s === 'replied' ? 'violet' : s === 'awaiting_approval' ? 'amber' : 'sky'
  return <Chip tone={tone}>{STATUS_LABEL[s]}</Chip>
}

export const FOLLOW_UP_LABEL: Record<follow_up_status, string> = {
  on_track: 'On track',
  due_soon: 'Due soon',
  overdue: 'Overdue',
  stopped: 'Stopped',
}

export function FollowUpChip({ s, text }: { s: follow_up_status; text?: string }) {
  const tone: chip_tone = s === 'on_track' ? 'mint' : s === 'due_soon' ? 'amber' : s === 'overdue' ? 'red' : 'grey'
  const icon = s === 'on_track' ? <CircleCheck /> : s === 'stopped' ? undefined : <TriangleAlert />
  return <Chip tone={tone} icon={icon}>{text ?? FOLLOW_UP_LABEL[s]}</Chip>
}

export function EmailCount({ n }: { n: number }) {
  return <Chip tone={n >= 4 ? 'red' : 'grey'}>{n} of 4</Chip>
}
