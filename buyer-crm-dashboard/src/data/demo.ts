// SYNTHETIC DEMO DATA — every company, person and email address below is invented.
// Domains use the reserved ".example" TLD so nothing here can reach a real inbox.
import type {
  app_state, approval_item, buyer, buyer_message, chatgpt_result, decision_log,
  email_type, item_status, settings,
} from '../types'
import { fingerprint } from '../lib/utils'

const HOUR = 3_600_000
const DAY = 24 * HOUR

function ago(days: number, hours = 0, now = Date.now()) {
  return new Date(now - days * DAY - hours * HOUR).toISOString()
}

export const DEFAULT_SETTINGS: settings = {
  follow_up_interval_days: 7, // PLACEHOLDER — Soliman to confirm
  follow_up_interval_confirmed: false,
  send_window_start: '10:30',
  send_window_end: '11:30',
  chatgpt_review_enabled: false,
  dark_mode: false,
}

type buyer_seed = Omit<buyer, 'next_follow_up_at' | 'follow_up_status' | 'first_email_at' | 'last_email_at'> & {
  first_days_ago: number | null
  last_days_ago: number | null
}

const BUYER_SEEDS: buyer_seed[] = [
  { buyer_id: 'b01', company_name: 'Northwind Denim Co. (Demo)', country: 'us', contact_name: 'Jordan Example', contact_title: 'Sourcing Manager', email: 'jordan@northwind-denim.example', email_verified: true, fit_score_display: '82/100', categories: ['denim_bottoms'], emails_sent_count: 1, first_days_ago: 6, last_days_ago: 6, replied: false },
  { buyer_id: 'b02', company_name: 'Maple Loom Apparel (Demo)', country: 'ca', contact_name: 'Taylor Sample', contact_title: 'Head of Production', email: 'taylor@maple-loom.example', email_verified: true, fit_score_display: '8/10', categories: ['chino_twill'], emails_sent_count: 2, first_days_ago: 20, last_days_ago: 10, replied: false },
  { buyer_id: 'b03', company_name: 'Thames Weave Ltd (Demo)', country: 'gb', contact_name: 'Morgan Placeholder', contact_title: 'Buyer, Menswear', email: 'morgan@thames-weave.example', email_verified: true, fit_score_display: '76/100', categories: ['woven_jacket', 'chino_twill'], emails_sent_count: 1, first_days_ago: 7, last_days_ago: 7, replied: false },
  { buyer_id: 'b04', company_name: 'Rheinfaden Mode GmbH (Demo)', country: 'de', contact_name: 'Kim Testperson', contact_title: 'Head of Buying', email: 'kim@rheinfaden-mode.example', email_verified: true, fit_score_display: '71/100', categories: ['corduroy'], emails_sent_count: 2, first_days_ago: 15, last_days_ago: 8, replied: true },
  { buyer_id: 'b05', company_name: 'Polder Kids BV (Demo)', country: 'nl', contact_name: 'Robin Voorbeeld', contact_title: 'Product Developer, Kidswear', email: 'robin@polder-kids.example', email_verified: false, fit_score_display: '7/10', categories: ['womens_kids_wovens'], emails_sent_count: 1, first_days_ago: 9, last_days_ago: 9, replied: false },
  { buyer_id: 'b06', company_name: 'Sakura Indigo KK (Demo)', country: 'jp', contact_name: 'Hana Dummy', contact_title: 'MD Manager', email: 'hana@sakura-indigo.example', email_verified: true, fit_score_display: '88/100', categories: ['denim_bottoms'], emails_sent_count: 0, first_days_ago: null, last_days_ago: null, replied: false },
  { buyer_id: 'b07', company_name: 'Hangang Basics (Demo)', country: 'kr', contact_name: 'Min Sample', contact_title: 'Sourcing Lead', email: 'min@hangang-basics.example', email_verified: true, fit_score_display: '69/100', categories: ['chino_twill'], emails_sent_count: 0, first_days_ago: null, last_days_ago: null, replied: false },
  { buyer_id: 'b08', company_name: 'Fjord & Field AB (Demo)', country: 'se', contact_name: 'Sam Exempel', contact_title: 'Production Manager', email: 'sam@fjord-field.example', email_verified: true, fit_score_display: '74/100', categories: ['woven_jacket'], emails_sent_count: 4, first_days_ago: 60, last_days_ago: 24, replied: false },
  { buyer_id: 'b09', company_name: 'Lumière Atelier (Demo)', country: 'fr', contact_name: 'Camille Fictif', contact_title: "Buyer, Women's Wovens", email: 'camille@lumiere-atelier.example', email_verified: true, fit_score_display: '79/100', categories: ['womens_kids_wovens'], emails_sent_count: 0, first_days_ago: null, last_days_ago: null, replied: false },
  { buyer_id: 'b10', company_name: 'Great Lakes Workpant Co. (Demo)', country: 'us', contact_name: 'Casey Mock', contact_title: 'VP Sourcing', email: 'casey@greatlakes-workpant.example', email_verified: true, fit_score_display: '9/10', categories: ['chino_twill'], emails_sent_count: 1, first_days_ago: 12, last_days_ago: 12, replied: false },
  { buyer_id: 'b11', company_name: 'Harbour Cord Ltd (Demo)', country: 'gb', contact_name: 'Alex Fakename', contact_title: 'Buying Director', email: 'alex@harbour-cord.example', email_verified: true, fit_score_display: '84/100', categories: ['corduroy', 'chino_twill'], emails_sent_count: 1, first_days_ago: 5, last_days_ago: 5, replied: true },
  { buyer_id: 'b12', company_name: 'Prairie Denim Supply (Demo)', country: 'ca', contact_name: 'Jamie Notreal', contact_title: 'Category Manager', email: 'jamie@prairie-denim.example', email_verified: true, fit_score_display: '80/100', categories: ['denim_bottoms'], emails_sent_count: 1, first_days_ago: 2, last_days_ago: 2, replied: false },
  { buyer_id: 'b13', company_name: 'Seoul Twill House (Demo)', country: 'kr', contact_name: 'Jin Example', contact_title: 'Merchandising Manager', email: 'jin@seoul-twill.example', email_verified: true, fit_score_display: '7/10', categories: ['chino_twill', 'woven_jacket'], emails_sent_count: 1, first_days_ago: 3, last_days_ago: 3, replied: false },
]

const INTRO =
  "I'm Soliman Hossin, Managing Partner at Utter Sourcing, an apparel sourcing and production partner in Dhaka, Bangladesh. We coordinate woven garment production through partner factories there, and our China office supports fabric sourcing, development and quality control."

function first_email(first: string, observation: string, question: string) {
  return `Hi ${first},\n\n${INTRO}\n\n${observation}\n\n${question}`
}

interface item_seed {
  item_id: string
  buyer_id: string
  email_type: email_type
  status: item_status
  subject: string
  body: string
  chatgpt_result: chatgpt_result
  chatgpt_comments: string
  reviewed_days_ago: number | null
  created_days_ago: number
  created_hours_ago?: number
  sent_days_ago?: number
  version?: number
  correction_note?: string
}

const ITEM_SEEDS: item_seed[] = [
  // ---- waiting for approval ----
  {
    item_id: 'i01', buyer_id: 'b06', email_type: 'first_email', status: 'awaiting_approval',
    subject: "denim bottoms for your spring range",
    body: first_email('Hana', "I noticed the wide-leg denim styles in Sakura Indigo's current range. Denim bottoms are one of the woven categories we focus on.", 'Does denim sourcing sit within your area, or is there a colleague I should speak to?'),
    chatgpt_result: 'approved', chatgpt_comments: 'Clear and short. One real observation, one question. No claims found.', reviewed_days_ago: 0, created_days_ago: 0, created_hours_ago: 5,
  },
  {
    item_id: 'i02', buyer_id: 'b07', email_type: 'first_email', status: 'draft_ready',
    subject: "chino trousers at Hangang Basics",
    body: first_email('Min', 'I saw the cotton chino trousers in your basics line. Chino and twill trousers are among the woven categories we work on.', 'Are you looking at new sourcing options for chinos this year?'),
    chatgpt_result: 'not_checked', chatgpt_comments: '', reviewed_days_ago: null, created_days_ago: 0, created_hours_ago: 1,
  },
  {
    item_id: 'i03', buyer_id: 'b09', email_type: 'first_email', status: 'needs_correction', version: 2,
    subject: "women's woven shirts",
    body: first_email('Camille', "I noticed the poplin shirts in Lumière Atelier's women's range. Women's woven tops are one of the categories we focus on.", 'Do woven shirts sit within your buying area?'),
    correction_note: 'Mention the poplin shirt by name and keep the question shorter.',
    chatgpt_result: 'needs_changes', chatgpt_comments: 'Observation is generic. Make it specific to one product.', reviewed_days_ago: 1, created_days_ago: 1,
  },
  {
    item_id: 'i04', buyer_id: 'b11', email_type: 'buyer_reply_response', status: 'awaiting_approval',
    subject: 'Re: corduroy trousers',
    body: "Hi Alex,\n\nThank you for coming back to me. Happy to share more. To point you to the right options, could you tell me which corduroy styles you are planning for next autumn and the approximate quantities per style?\n\nI'll then come back with the details for those styles.",
    chatgpt_result: 'approved', chatgpt_comments: 'Answers the buyer question without making claims. Good next step.', reviewed_days_ago: 0, created_days_ago: 0, created_hours_ago: 3,
  },
  {
    item_id: 'i05', buyer_id: 'b02', email_type: 'follow_up_2', status: 'chatgpt_reviewed',
    subject: 'Re: twill trousers',
    body: "Hi Taylor,\n\nOne last note from me. If woven trousers are handled by a colleague, I'd be grateful if you could point me to the right person. Thank you either way.",
    chatgpt_result: 'needs_changes', chatgpt_comments: 'Fine overall. Consider removing "One last note from me" to sound less abrupt.', reviewed_days_ago: 0, created_days_ago: 0, created_hours_ago: 8,
  },
  // ---- approved, ready for Soliman to send ----
  {
    item_id: 'i06', buyer_id: 'b01', email_type: 'follow_up_1', status: 'approved_to_send',
    subject: 'Re: denim for Northwind',
    body: "Hi Jordan,\n\nA short follow-up to my note last week. With denim bottoms, fabric weight and stretch decide a lot about fit, so our China office looks at both before anything goes to a partner factory in Bangladesh.\n\nIs denim a regular part of your range each season?",
    chatgpt_result: 'approved', chatgpt_comments: 'Good. No claims.', reviewed_days_ago: 1, created_days_ago: 1,
  },
  // ---- sent history ----
  { item_id: 'i10', buyer_id: 'b01', email_type: 'first_email', status: 'sent', subject: 'denim for Northwind', body: first_email('Jordan', 'I noticed the straight-leg jeans in your new collection.', 'Does denim sourcing sit within your area?'), chatgpt_result: 'approved', chatgpt_comments: '', reviewed_days_ago: 7, created_days_ago: 7, sent_days_ago: 6 },
  { item_id: 'i11', buyer_id: 'b02', email_type: 'first_email', status: 'sent', subject: 'twill trousers', body: first_email('Taylor', 'I saw the twill work trousers in your range.', 'Do woven trousers sit within your area?'), chatgpt_result: 'approved', chatgpt_comments: '', reviewed_days_ago: 21, created_days_ago: 21, sent_days_ago: 20 },
  { item_id: 'i12', buyer_id: 'b02', email_type: 'follow_up_1', status: 'sent', subject: 'Re: twill trousers', body: 'Hi Taylor,\n\nA short follow-up to my earlier note. Which part of trouser sourcing takes the most time for your team: fabric, fit or timing?', chatgpt_result: 'approved', chatgpt_comments: '', reviewed_days_ago: 11, created_days_ago: 11, sent_days_ago: 10 },
  { item_id: 'i13', buyer_id: 'b03', email_type: 'first_email', status: 'sent', subject: 'woven jackets', body: first_email('Morgan', 'I noticed the cotton overshirts in your menswear range.', 'Do woven jackets sit within your buying area?'), chatgpt_result: 'approved', chatgpt_comments: '', reviewed_days_ago: 8, created_days_ago: 8, sent_days_ago: 7 },
  { item_id: 'i14', buyer_id: 'b04', email_type: 'first_email', status: 'sent', subject: 'corduroy trousers', body: first_email('Kim', 'I noticed the corduroy trousers in your autumn range.', 'Does corduroy sit within your buying area?'), chatgpt_result: 'approved', chatgpt_comments: '', reviewed_days_ago: 16, created_days_ago: 16, sent_days_ago: 15 },
  { item_id: 'i15', buyer_id: 'b04', email_type: 'follow_up_1', status: 'replied', subject: 'Re: corduroy trousers', body: 'Hi Kim,\n\nA short follow-up to my note last week. Is corduroy a regular part of your autumn range, or more of a seasonal extra?', chatgpt_result: 'approved', chatgpt_comments: '', reviewed_days_ago: 9, created_days_ago: 9, sent_days_ago: 8 },
  { item_id: 'i16', buyer_id: 'b05', email_type: 'first_email', status: 'sent', subject: "kids' woven bottoms", body: first_email('Robin', "I saw the kids' twill trousers in your range.", "Do kids' wovens sit within your area?"), chatgpt_result: 'approved', chatgpt_comments: '', reviewed_days_ago: 10, created_days_ago: 10, sent_days_ago: 9 },
  { item_id: 'i17', buyer_id: 'b10', email_type: 'first_email', status: 'sent', subject: 'twill work trousers', body: first_email('Casey', 'I noticed the twill work trousers in your range.', 'Are you reviewing sourcing options for work trousers this year?'), chatgpt_result: 'approved', chatgpt_comments: '', reviewed_days_ago: 13, created_days_ago: 13, sent_days_ago: 12 },
  { item_id: 'i18', buyer_id: 'b11', email_type: 'first_email', status: 'replied', subject: 'corduroy trousers', body: first_email('Alex', 'I noticed the corduroy trousers in your range.', 'Does corduroy sit within your buying area?'), chatgpt_result: 'approved', chatgpt_comments: '', reviewed_days_ago: 6, created_days_ago: 6, sent_days_ago: 5 },
  { item_id: 'i19', buyer_id: 'b12', email_type: 'first_email', status: 'sent', subject: 'denim bottoms', body: first_email('Jamie', 'I noticed the slim-fit jeans in your range.', 'Does denim sit within your category?'), chatgpt_result: 'approved', chatgpt_comments: '', reviewed_days_ago: 3, created_days_ago: 3, sent_days_ago: 2 },
  { item_id: 'i20', buyer_id: 'b13', email_type: 'first_email', status: 'sent', subject: 'twill trousers and jackets', body: first_email('Jin', 'I noticed the twill trousers in your range.', 'Do woven trousers sit within your area?'), chatgpt_result: 'approved', chatgpt_comments: '', reviewed_days_ago: 4, created_days_ago: 4, sent_days_ago: 3 },
  { item_id: 'i21', buyer_id: 'b08', email_type: 'follow_up_2', status: 'sent', subject: 'Re: woven jackets', body: "Hi Sam,\n\nOne last note from me. If woven jackets are handled by a colleague, I'd be grateful if you could point me to the right person.", chatgpt_result: 'approved', chatgpt_comments: '', reviewed_days_ago: 25, created_days_ago: 25, sent_days_ago: 24 },
]

const MESSAGE_SEEDS = [
  { message_id: 'm01', buyer_id: 'b04', days_ago: 1, subject: 'Re: corduroy trousers', body: 'Thanks for your note. We are planning corduroy trousers for next autumn. Which fabric weights do you usually work with?', is_new: true },
  { message_id: 'm02', buyer_id: 'b11', days_ago: 0.3, subject: 'Re: corduroy trousers', body: 'Hello Soliman, this could be interesting for us. Can you share more details about how you work?', is_new: true },
]

export function build_demo_state(now = Date.now()): app_state {
  const buyers: buyer[] = BUYER_SEEDS.map(({ first_days_ago, last_days_ago, ...b }) => ({
    ...b,
    first_email_at: first_days_ago == null ? null : ago(first_days_ago, 0, now),
    last_email_at: last_days_ago == null ? null : ago(last_days_ago, 0, now),
    next_follow_up_at: null,
    follow_up_status: 'on_track',
  }))
  const by_id = new Map(buyers.map((b) => [b.buyer_id, b]))

  const items: approval_item[] = ITEM_SEEDS.map((s) => {
    const b = by_id.get(s.buyer_id)!
    const version = s.version ?? 1
    const fp = fingerprint(b.email, s.subject, s.body, version)
    const approved = s.status === 'approved_to_send' || s.status === 'sent' || s.status === 'replied'
    return {
      item_id: s.item_id,
      buyer_id: s.buyer_id,
      email_type: s.email_type,
      version,
      recipient_email: b.email,
      subject: s.subject,
      body: s.body,
      chatgpt_result: s.chatgpt_result,
      chatgpt_comments: s.chatgpt_comments,
      chatgpt_reviewed_at: s.reviewed_days_ago == null ? null : ago(s.reviewed_days_ago, (s.created_hours_ago ?? 0) / 2, now),
      status: s.status,
      content_fingerprint: fp,
      created_at: ago(s.created_days_ago, s.created_hours_ago ?? 0, now),
      correction_note: s.correction_note ?? '',
      approved_fingerprint: approved ? fp : null,
      approved_version: approved ? version : null,
      sent_at: s.sent_days_ago == null ? null : ago(s.sent_days_ago, 0, now),
      previous_versions: version > 1
        ? [{
            version: 1,
            subject: s.subject,
            body: s.body.replace('poplin shirts', 'shirts'),
            content_fingerprint: fingerprint(b.email, s.subject, s.body.replace('poplin shirts', 'shirts'), 1),
            created_at: ago(s.created_days_ago + 1, 0, now),
            correction_note: s.correction_note ?? '',
          }]
        : [],
    }
  })

  const logs: decision_log[] = []
  for (const it of items) {
    if (it.status === 'sent' || it.status === 'replied' || it.status === 'approved_to_send') {
      const sent = it.sent_at ? new Date(it.sent_at).getTime() : now - DAY
      logs.push({ log_id: `l_${it.item_id}_a`, item_id: it.item_id, version: it.version, decision: 'approve', note: '', decided_at: new Date(sent - 20 * HOUR).toISOString() })
      if (it.sent_at) logs.push({ log_id: `l_${it.item_id}_s`, item_id: it.item_id, version: it.version, decision: 'marked_sent', note: '', decided_at: it.sent_at })
    }
    if (it.status === 'needs_correction') {
      logs.push({ log_id: `l_${it.item_id}_c`, item_id: it.item_id, version: 1, decision: 'needs_correction', note: it.correction_note, decided_at: ago(1, 0, now) })
    }
  }
  logs.sort((a, b) => b.decided_at.localeCompare(a.decided_at))

  const messages: buyer_message[] = MESSAGE_SEEDS.map((m) => ({
    message_id: m.message_id, buyer_id: m.buyer_id, received_at: ago(m.days_ago, 0, now),
    subject: m.subject, body: m.body, is_new: m.is_new,
  }))

  return { buyers, items, logs, messages, settings: { ...DEFAULT_SETTINGS } }
}
