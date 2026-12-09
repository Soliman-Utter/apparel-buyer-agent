import { animate, useMotionValue, useTransform, motion } from 'framer-motion'
import { useEffect, type HTMLAttributes, type ReactNode } from 'react'
import { avatar_tone, cn, initials } from '../../lib/utils'
import { country } from '../../lib/time'

export function Card({ className, ...p }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('rounded-2xl bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04),0_1px_3px_rgba(16,24,40,0.06)] ring-1 ring-slate-200/70 dark:bg-[#141f1b] dark:ring-white/5', className)}
      {...p}
    />
  )
}

export type chip_tone = 'mint' | 'amber' | 'red' | 'grey' | 'sky' | 'violet' | 'green'

const TONES: Record<chip_tone, string> = {
  mint: 'bg-emerald-50 text-emerald-800 ring-emerald-200/70 dark:bg-emerald-500/15 dark:text-emerald-200 dark:ring-emerald-400/20',
  green: 'bg-brand-700 text-white ring-transparent',
  amber: 'bg-amber-50 text-amber-800 ring-amber-200/70 dark:bg-amber-500/15 dark:text-amber-200 dark:ring-amber-400/20',
  red: 'bg-red-50 text-red-700 ring-red-200/70 dark:bg-red-500/15 dark:text-red-200 dark:ring-red-400/20',
  grey: 'bg-slate-100 text-slate-600 ring-slate-200 dark:bg-white/5 dark:text-slate-300 dark:ring-white/10',
  sky: 'bg-sky-50 text-sky-800 ring-sky-200/70 dark:bg-sky-500/15 dark:text-sky-200 dark:ring-sky-400/20',
  violet: 'bg-violet-50 text-violet-800 ring-violet-200/70 dark:bg-violet-500/15 dark:text-violet-200 dark:ring-violet-400/20',
}

export function Chip({ tone = 'grey', className, children, icon }: { tone?: chip_tone; className?: string; children: ReactNode; icon?: ReactNode }) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset whitespace-nowrap [&_svg]:size-3', TONES[tone], className)}>
      {icon}
      {children}
    </span>
  )
}

export function Avatar({ name, size = 'md', className }: { name: string; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const s = size === 'sm' ? 'size-8 text-[11px]' : size === 'lg' ? 'size-14 text-lg' : 'size-10 text-sm'
  return (
    <span className={cn('inline-flex shrink-0 items-center justify-center rounded-full font-bold', s, avatar_tone(name), className)}>
      {initials(name)}
    </span>
  )
}

export function Flag({ code, withName = false, className }: { code: string; withName?: boolean; className?: string }) {
  const c = country(code)
  return (
    <span className={cn('inline-flex items-center gap-1', className)} title={c.name}>
      <span aria-hidden className="text-base leading-none">{c.flag}</span>
      {withName && <span>{c.name}</span>}
      {!withName && <span className="sr-only">{c.name}</span>}
    </span>
  )
}

export function Counter({ value }: { value: number }) {
  const mv = useMotionValue(0)
  const rounded = useTransform(mv, (v) => Math.round(v).toString())
  useEffect(() => {
    const c = animate(mv, value, { duration: 0.8, ease: 'easeOut' })
    return () => c.stop()
  }, [value, mv])
  return <motion.span>{rounded}</motion.span>
}

export function Switch({ checked, onChange, label, id }: { checked: boolean; onChange: (v: boolean) => void; label: string; id: string }) {
  return (
    <button
      id={id}
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn('relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors', checked ? 'bg-brand-700' : 'bg-slate-300 dark:bg-white/15')}
    >
      <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 32 }} className={cn('block size-5 rounded-full bg-white shadow', checked ? 'ml-6' : 'ml-1')} />
    </button>
  )
}

export function Empty({ icon, title, text }: { icon: ReactNode; title: string; text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center text-slate-500 dark:text-slate-400">
      <div className="rounded-2xl bg-slate-100 p-3 text-slate-400 dark:bg-white/5 [&_svg]:size-6">{icon}</div>
      <p className="font-semibold text-slate-700 dark:text-slate-200">{title}</p>
      {text && <p className="max-w-xs text-sm">{text}</p>}
    </div>
  )
}

export function Select({ value, onChange, options, label, className }: {
  value: string; onChange: (v: string) => void; options: { value: string; label: string }[]; label: string; className?: string
}) {
  return (
    <label className={cn('relative', className)}>
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full appearance-none rounded-xl bg-white pl-3 pr-8 text-sm font-medium text-slate-700 ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-600/40 dark:bg-white/5 dark:text-slate-200 dark:ring-white/10"
      >
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">▾</span>
    </label>
  )
}
