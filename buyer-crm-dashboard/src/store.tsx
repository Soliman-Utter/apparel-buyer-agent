import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react'
import type { app_state, approval_item, buyer, decision_log, settings } from './types'
import { clear_local, demo_source, save_local } from './data/source'
import { build_demo_state } from './data/demo'
import { fingerprint, new_id } from './lib/utils'
import { follow_up_template, MAX_EMAILS, plan_follow_ups } from './lib/followup'

type action =
  | { type: 'approve'; item_id: string }
  | { type: 'needs_correction'; item_id: string; note: string }
  | { type: 'reject'; item_id: string; note: string }
  | { type: 'save_rewrite'; item_id: string; subject: string; body: string }
  | { type: 'mark_sent'; item_id: string }
  | { type: 'prepare_follow_ups' }
  | { type: 'mark_replies_read'; buyer_id: string }
  | { type: 'update_settings'; patch: Partial<settings> }
  | { type: 'reset' }

function log(state: app_state, item: approval_item, decision: decision_log['decision'], note = ''): decision_log[] {
  return [{ log_id: new_id('log'), item_id: item.item_id, version: item.version, decision, note, decided_at: new Date().toISOString() }, ...state.logs]
}

function patch_item(state: app_state, item_id: string, fn: (i: approval_item) => approval_item) {
  return state.items.map((i) => (i.item_id === item_id ? fn(i) : i))
}

/** Whether APPROVE is allowed for this item right now, and why not. */
export function approve_block_reason(item: approval_item, b: buyer | undefined): string | null {
  if (!b) return 'Buyer not found'
  if (item.status === 'needs_correction') return 'Waiting for the rewrite'
  if (item.email_type !== 'buyer_reply_response') {
    if (b.replied) return 'Buyer replied – review conversation first'
    if (b.emails_sent_count >= MAX_EMAILS) return '4 emails reached for this buyer'
  }
  return null
}

export function approval_valid(item: approval_item) {
  return item.approved_fingerprint === item.content_fingerprint && item.approved_version === item.version
}

function reducer(state: app_state, a: action): app_state {
  switch (a.type) {
    case 'approve': {
      const it = state.items.find((i) => i.item_id === a.item_id)
      const b = it && state.buyers.find((x) => x.buyer_id === it.buyer_id)
      if (!it || approve_block_reason(it, b)) return state
      if (!['draft_ready', 'chatgpt_reviewed', 'awaiting_approval'].includes(it.status)) return state
      return {
        ...state,
        items: patch_item(state, it.item_id, (i) => ({ ...i, status: 'approved_to_send', approved_fingerprint: i.content_fingerprint, approved_version: i.version })),
        logs: log(state, it, 'approve'),
      }
    }
    case 'needs_correction': {
      const it = state.items.find((i) => i.item_id === a.item_id)
      if (!it || !a.note.trim()) return state
      const nv = it.version + 1
      return {
        ...state,
        items: patch_item(state, it.item_id, (i) => ({
          ...i,
          previous_versions: [...i.previous_versions, {
            version: i.version, subject: i.subject, body: i.body, content_fingerprint: i.content_fingerprint,
            created_at: i.created_at, correction_note: a.note.trim(),
          }],
          version: nv,
          content_fingerprint: fingerprint(i.recipient_email, i.subject, i.body, nv),
          status: 'needs_correction',
          correction_note: a.note.trim(),
          approved_fingerprint: null, // old approvals become invalid
          approved_version: null,
          chatgpt_result: 'not_checked',
          chatgpt_comments: '',
          chatgpt_reviewed_at: null,
          created_at: new Date().toISOString(),
        })),
        logs: log(state, it, 'needs_correction', a.note.trim()),
      }
    }
    case 'reject': {
      const it = state.items.find((i) => i.item_id === a.item_id)
      if (!it) return state
      return {
        ...state,
        items: patch_item(state, it.item_id, (i) => ({ ...i, status: 'rejected', approved_fingerprint: null, approved_version: null })),
        logs: log(state, it, 'reject', a.note.trim()),
      }
    }
    case 'save_rewrite': {
      return {
        ...state,
        items: patch_item(state, a.item_id, (i) => i.status !== 'needs_correction' ? i : ({
          ...i,
          subject: a.subject,
          body: a.body,
          content_fingerprint: fingerprint(i.recipient_email, a.subject, a.body, i.version),
          status: 'awaiting_approval',
        })),
      }
    }
    case 'mark_sent': {
      const it = state.items.find((i) => i.item_id === a.item_id)
      if (!it || it.status !== 'approved_to_send' || !approval_valid(it)) return state
      const now = new Date().toISOString()
      return {
        ...state,
        items: patch_item(state, it.item_id, (i) => ({ ...i, status: 'sent', sent_at: now })),
        buyers: state.buyers.map((b) => b.buyer_id !== it.buyer_id ? b : ({
          ...b,
          emails_sent_count: it.email_type === 'buyer_reply_response' ? b.emails_sent_count : b.emails_sent_count + 1,
          first_email_at: b.first_email_at ?? now,
          last_email_at: now,
        })),
        logs: log(state, it, 'marked_sent'),
      }
    }
    case 'prepare_follow_ups': {
      const plan = plan_follow_ups(state.buyers, state.items, state.settings)
      const now = new Date().toISOString()
      const created: approval_item[] = plan.prepare.map(({ buyer: b, email_type }) => {
        const last = [...state.items]
          .filter((i) => i.buyer_id === b.buyer_id && i.sent_at)
          .sort((x, y) => (y.sent_at ?? '').localeCompare(x.sent_at ?? ''))[0]
        const t = follow_up_template(b, email_type, last?.subject ?? 'woven garments')
        return {
          item_id: new_id('item'), buyer_id: b.buyer_id, email_type, version: 1,
          recipient_email: b.email, subject: t.subject, body: t.body,
          chatgpt_result: 'not_checked', chatgpt_comments: '', chatgpt_reviewed_at: null,
          status: 'draft_ready', content_fingerprint: fingerprint(b.email, t.subject, t.body, 1),
          created_at: now, correction_note: '', approved_fingerprint: null, approved_version: null,
          sent_at: null, previous_versions: [],
        }
      })
      return { ...state, items: [...created, ...state.items] }
    }
    case 'mark_replies_read':
      return { ...state, messages: state.messages.map((m) => m.buyer_id === a.buyer_id ? { ...m, is_new: false } : m) }
    case 'update_settings':
      return { ...state, settings: { ...state.settings, ...a.patch } }
    case 'reset':
      return { ...build_demo_state(), settings: { ...state.settings, dark_mode: state.settings.dark_mode } }
  }
}

interface store {
  state: app_state
  dispatch: (a: action) => void
  buyer_of: (id: string) => buyer | undefined
  reset: () => void
}

const Ctx = createContext<store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => demo_source.load())
  useEffect(() => { save_local(state) }, [state])
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.settings.dark_mode)
  }, [state.settings.dark_mode])
  const buyer_index = useMemo(() => new Map(state.buyers.map((b) => [b.buyer_id, b])), [state.buyers])
  const buyer_of = useCallback((id: string) => buyer_index.get(id), [buyer_index])
  const reset = useCallback(() => { clear_local(); dispatch({ type: 'reset' }) }, [])
  const value = useMemo(() => ({ state, dispatch, buyer_of, reset }), [state, buyer_of, reset])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore outside StoreProvider')
  return s
}
