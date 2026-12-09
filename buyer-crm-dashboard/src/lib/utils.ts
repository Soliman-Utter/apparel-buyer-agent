import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { category, email_type } from '../types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** FNV-1a 32-bit hash, hex. Used for content_fingerprint (not for security). */
export function fnv1a(text: string): string {
  let h = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return (h >>> 0).toString(16).padStart(8, '0')
}

export function fingerprint(recipient: string, subject: string, body: string, version: number) {
  return fnv1a(`${recipient}␟${subject}␟${body}␟${version}`)
}

export function new_id(prefix: string) {
  const rnd = typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID().slice(0, 8)
    : Math.random().toString(36).slice(2, 10)
  return `${prefix}_${rnd}`
}

export const EMAIL_TYPE_LABEL: Record<email_type, string> = {
  first_email: 'First email',
  follow_up_1: 'Follow-up 1',
  follow_up_2: 'Follow-up 2',
  buyer_reply_response: 'Reply',
}

export const CATEGORY_LABEL: Record<category, string> = {
  denim_bottoms: 'Denim bottoms',
  chino_twill: 'Chino/Twill',
  woven_jacket: 'Woven jacket',
  corduroy: 'Corduroy',
  womens_kids_wovens: "Women's/Kids wovens",
}

// Same signature the live n8n Buyer Outreach Sender adds when it sends.
export const SIGNATURE = [
  'Best regards,',
  'Soliman Hossin',
  'Managing Partner | Utter Sourcing',
  'Contact: +8801973550077',
  'House#768, Road#10, Avenue#6,',
  'Mirpur DOHS, Dhaka, Bangladesh.',
  'Website: www.uttersourcing.com',
].join('\n')

export function initials(name: string) {
  return name
    .replace(/\(.*?\)/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('')
}

const AVATAR_TONES = [
  'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200',
  'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200',
  'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
  'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200',
  'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-200',
  'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200',
]

export function avatar_tone(seed: string) {
  return AVATAR_TONES[parseInt(fnv1a(seed).slice(0, 6), 16) % AVATAR_TONES.length]!
}

/** "76/100" -> 0.76, "8/10" -> 0.8. Used for filtering only; display keeps the original scale. */
export function fit_ratio(display: string): number {
  const m = display.match(/([\d.]+)\s*\/\s*([\d.]+)/)
  if (!m) return 0
  return Number(m[1]) / Number(m[2])
}

export function csv_escape(v: unknown) {
  const s = v == null ? '' : String(v)
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}
