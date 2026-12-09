import type { screen } from './components/layout'

export type approvals_filter = 'all' | 'first_email' | 'follow_up' | 'buyer_reply' | 'needs_correction' | 'approved_to_send'

export interface nav_target {
  screen: screen
  filter?: approvals_filter
  item_id?: string
  buyer_id?: string
}

export type go_fn = (t: screen | nav_target) => void
