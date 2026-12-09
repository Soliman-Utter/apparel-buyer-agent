import type { app_state } from '../types'
import { build_demo_state } from './demo'

/**
 * Where the dashboard gets its data.
 * Phase 1: DemoDataSource only (synthetic data, decisions kept in localStorage).
 * Phase 2 (after Soliman approves): a READ-ONLY source may implement `load()`.
 * No implementation may send email or write back to n8n, the sheet or the mailbox.
 */
export interface DataSource {
  readonly name: string
  readonly is_demo: boolean
  load(): app_state
}

const STORAGE_KEY = 'utter_buyer_dashboard_demo_v1'

export const demo_source: DataSource = {
  name: 'demo',
  is_demo: true,
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) return JSON.parse(raw) as app_state
    } catch {
      /* fall through to fresh demo data */
    }
    return build_demo_state()
  },
}

export function save_local(state: app_state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    /* storage full or blocked: decisions stay in memory for this visit */
  }
}

export function clear_local() {
  localStorage.removeItem(STORAGE_KEY)
}
