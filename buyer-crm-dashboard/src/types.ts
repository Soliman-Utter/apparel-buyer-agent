// Data model for the Buyer Email Approval & Follow-up Dashboard.
// All machine-readable keys and status values are lowercase snake_case.

export type email_type = 'first_email' | 'follow_up_1' | 'follow_up_2' | 'buyer_reply_response'

export type item_status =
  | 'draft_ready'
  | 'chatgpt_reviewed'
  | 'awaiting_approval'
  | 'needs_correction'
  | 'rejected'
  | 'approved_to_send'
  | 'sent'
  | 'replied'

export type chatgpt_result = 'approved' | 'needs_changes' | 'not_checked'

export type follow_up_status = 'on_track' | 'due_soon' | 'overdue' | 'stopped'

export type category =
  | 'denim_bottoms'
  | 'chino_twill'
  | 'woven_jacket'
  | 'corduroy'
  | 'womens_kids_wovens'

export interface buyer {
  buyer_id: string
  company_name: string
  country: string // ISO-3166 alpha-2, lowercase (e.g. "us")
  contact_name: string
  contact_title: string
  email: string
  email_verified: boolean
  fit_score_display: string // original scale, never converted (e.g. "76/100" or "8/10")
  categories: category[]
  emails_sent_count: number // max 4, includes earlier outreach
  first_email_at: string | null
  last_email_at: string | null
  replied: boolean
  next_follow_up_at: string | null // recomputed from settings; stored for export only
  follow_up_status: follow_up_status // recomputed from settings; stored for export only
}

export interface approval_version {
  version: number
  subject: string
  body: string
  content_fingerprint: string
  created_at: string
  correction_note: string
}

export interface approval_item {
  item_id: string
  buyer_id: string
  email_type: email_type
  version: number
  recipient_email: string
  subject: string
  body: string
  chatgpt_result: chatgpt_result
  chatgpt_comments: string
  chatgpt_reviewed_at: string | null
  status: item_status
  content_fingerprint: string // hash of recipient + subject + body + version
  created_at: string
  // Local Phase 1 bookkeeping
  correction_note: string
  approved_fingerprint: string | null
  approved_version: number | null
  sent_at: string | null
  previous_versions: approval_version[]
}

export interface decision_log {
  log_id: string
  item_id: string
  version: number
  decision: 'approve' | 'needs_correction' | 'reject' | 'marked_sent'
  note: string
  decided_at: string // ISO; shown in Asia/Dhaka
}

export interface buyer_message {
  message_id: string
  buyer_id: string
  received_at: string
  subject: string
  body: string
  is_new: boolean
}

export interface settings {
  follow_up_interval_days: number
  follow_up_interval_confirmed: boolean
  send_window_start: string // "HH:MM" buyer local time
  send_window_end: string
  chatgpt_review_enabled: boolean
  dark_mode: boolean
}

export interface app_state {
  buyers: buyer[]
  items: approval_item[]
  logs: decision_log[]
  messages: buyer_message[]
  settings: settings
}
