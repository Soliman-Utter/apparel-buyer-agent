export const DHAKA_TZ = 'Asia/Dhaka'

export const COUNTRIES: Record<string, { name: string; flag: string; tz: string }> = {
  us: { name: 'USA', flag: '🇺🇸', tz: 'America/New_York' },
  ca: { name: 'Canada', flag: '🇨🇦', tz: 'America/Toronto' },
  gb: { name: 'United Kingdom', flag: '🇬🇧', tz: 'Europe/London' },
  de: { name: 'Germany', flag: '🇩🇪', tz: 'Europe/Berlin' },
  nl: { name: 'Netherlands', flag: '🇳🇱', tz: 'Europe/Amsterdam' },
  fr: { name: 'France', flag: '🇫🇷', tz: 'Europe/Paris' },
  se: { name: 'Sweden', flag: '🇸🇪', tz: 'Europe/Stockholm' },
  jp: { name: 'Japan', flag: '🇯🇵', tz: 'Asia/Tokyo' },
  kr: { name: 'South Korea', flag: '🇰🇷', tz: 'Asia/Seoul' },
}

export function country(code: string) {
  return COUNTRIES[code] ?? { name: code.toUpperCase(), flag: '🏳️', tz: 'UTC' }
}

const DAY_MS = 86_400_000

interface parts { y: number; m: number; d: number; h: number; mi: number }

function parts_in(tz: string, date: Date): parts {
  const f = new Intl.DateTimeFormat('en-GB', {
    timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  })
  const out: Record<string, number> = {}
  for (const p of f.formatToParts(date)) if (p.type !== 'literal') out[p.type] = Number(p.value)
  return { y: out.year!, m: out.month!, d: out.day!, h: out.hour!, mi: out.minute! }
}

function zoned_to_utc(y: number, m: number, d: number, h: number, mi: number, tz: string): Date {
  const guess = Date.UTC(y, m - 1, d, h, mi)
  const p = parts_in(tz, new Date(guess))
  const wall = Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi)
  return new Date(guess - (wall - guess))
}

/** Calendar-day key in Dhaka, as a UTC-midnight timestamp. */
function dhaka_day(date: Date) {
  const p = parts_in(DHAKA_TZ, date)
  return Date.UTC(p.y, p.m - 1, p.d)
}

/** Whole Dhaka calendar days from today to `target` (negative = in the past). */
export function days_until(target: Date, now = new Date()) {
  return Math.round((dhaka_day(target) - dhaka_day(now)) / DAY_MS)
}

export function add_days(iso: string, days: number) {
  return new Date(new Date(iso).getTime() + days * DAY_MS)
}

export function fmt_dhaka(iso: string | Date, withTime = true) {
  const d = typeof iso === 'string' ? new Date(iso) : iso
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: DHAKA_TZ, day: '2-digit', month: 'short', year: withTime ? undefined : 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' as const } : {}),
  }).format(d)
}

export function fmt_in(tz: string, d: Date, opts: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat('en-GB', { timeZone: tz, ...opts }).format(d)
}

export function dhaka_clock(now = new Date()) {
  return fmt_in(DHAKA_TZ, now, { weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
}

export function dhaka_hour(now = new Date()) {
  return parts_in(DHAKA_TZ, now).h
}

export function time_ago(iso: string, now = new Date()) {
  const ms = now.getTime() - new Date(iso).getTime()
  const min = Math.max(0, Math.round(ms / 60_000))
  if (min < 60) return `${min}m`
  const h = Math.round(min / 60)
  if (h < 48) return `${h}h`
  return `${Math.round(h / 24)}d`
}

/** Next Mon–Fri window in the buyer's local time zone. Advice only. */
export function next_send_window(tz: string, start: string, end: string, now = new Date()) {
  const [sh, sm] = start.split(':').map(Number) as [number, number]
  const [eh, em] = end.split(':').map(Number) as [number, number]
  const p = parts_in(tz, now)
  for (let i = 0; i < 9; i++) {
    const base = new Date(Date.UTC(p.y, p.m - 1, p.d + i))
    const wd = base.getUTCDay()
    if (wd === 0 || wd === 6) continue
    const y = base.getUTCFullYear(), m = base.getUTCMonth() + 1, d = base.getUTCDate()
    const s = zoned_to_utc(y, m, d, sh, sm, tz)
    const e = zoned_to_utc(y, m, d, eh, em, tz)
    if (e.getTime() > now.getTime()) return { start: s, end: e, open_now: s.getTime() <= now.getTime() }
  }
  return null
}
