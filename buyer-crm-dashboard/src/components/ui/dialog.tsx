import * as D from '@radix-ui/react-dialog'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Button } from './button'
import { cn } from '../../lib/utils'

export function Modal({ open, onOpenChange, title, description, children, className }: {
  open: boolean; onOpenChange: (v: boolean) => void; title: string; description?: string; children?: ReactNode; className?: string
}) {
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <D.Portal forceMount>
            <D.Overlay asChild forceMount>
              <motion.div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            </D.Overlay>
            <D.Content asChild forceMount aria-describedby={description ? undefined : undefined}>
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className={cn('fixed inset-x-3 bottom-3 z-50 mx-auto max-w-md rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-slate-200 sm:inset-x-0 sm:bottom-auto sm:top-[18vh] dark:bg-[#16231e] dark:ring-white/10', className)}
              >
                <div className="flex items-start justify-between gap-4">
                  <D.Title className="text-lg font-bold text-slate-900 dark:text-white">{title}</D.Title>
                  <D.Close asChild>
                    <button aria-label="Close" className="-m-1 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10"><X className="size-5" /></button>
                  </D.Close>
                </div>
                {description ? <D.Description className="mt-1 text-sm text-slate-600 dark:text-slate-300">{description}</D.Description> : <D.Description className="sr-only">{title}</D.Description>}
                {children}
              </motion.div>
            </D.Content>
          </D.Portal>
        )}
      </AnimatePresence>
    </D.Root>
  )
}

export function Sheet({ open, onOpenChange, title, children }: {
  open: boolean; onOpenChange: (v: boolean) => void; title: string; children?: ReactNode
}) {
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <D.Portal forceMount>
            <D.Overlay asChild forceMount>
              <motion.div className="fixed inset-0 z-50 bg-slate-900/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            </D.Overlay>
            <D.Content asChild forceMount>
              <motion.div
                initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
                transition={{ type: 'spring', stiffness: 320, damping: 34 }}
                className="fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col bg-slate-50 shadow-2xl dark:bg-[#0f1915]"
              >
                <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 dark:border-white/5 dark:bg-[#141f1b]">
                  <D.Title className="text-base font-bold">{title}</D.Title>
                  <D.Description className="sr-only">{title}</D.Description>
                  <D.Close asChild>
                    <button aria-label="Close" className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10"><X className="size-5" /></button>
                  </D.Close>
                </div>
                <div className="flex-1 overflow-y-auto p-5">{children}</div>
              </motion.div>
            </D.Content>
          </D.Portal>
        )}
      </AnimatePresence>
    </D.Root>
  )
}

/** Reel-style confirmation pop-up. Confirms once, and blocks double clicks. */
export function ConfirmDialog({ open, onOpenChange, title, description, confirm_label, tone = 'primary', note, onConfirm, children }: {
  open: boolean
  onOpenChange: (v: boolean) => void
  title: string
  description?: string
  confirm_label: string
  tone?: 'primary' | 'amber' | 'danger'
  note?: { label: string; required: boolean; placeholder?: string }
  onConfirm: (note: string) => void
  children?: ReactNode
}) {
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const close = (v: boolean) => {
    if (!v) { setText(''); setBusy(false) }
    onOpenChange(v)
  }
  const disabled = busy || (note?.required === true && text.trim().length < 3)
  return (
    <Modal open={open} onOpenChange={close} title={title} description={description}>
      {children}
      {note && (
        <label className="mt-4 block">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{note.label}{note.required ? ' (required)' : ' (optional)'}</span>
          <textarea
            autoFocus
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={note.placeholder}
            rows={3}
            className="mt-1 w-full rounded-xl bg-slate-50 p-3 text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-600/40 dark:bg-white/5 dark:ring-white/10"
          />
        </label>
      )}
      <div className="mt-5 grid grid-cols-2 gap-2">
        <Button variant="outline" size="lg" onClick={() => close(false)}>Cancel</Button>
        <Button
          size="lg"
          variant={tone === 'primary' ? 'primary' : tone === 'amber' ? 'amber' : 'danger'}
          disabled={disabled}
          onClick={() => {
            if (busy) return
            setBusy(true)
            onConfirm(text)
            close(false)
          }}
        >
          {confirm_label}
        </Button>
      </div>
    </Modal>
  )
}
