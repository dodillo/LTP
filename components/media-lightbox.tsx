"use client"

import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import { X } from "lucide-react"
import { useMotion } from "./motion-provider"

type MediaLightboxProps = {
  open: boolean
  src: string
  alt: string
  onClose: () => void
}

export function MediaLightbox({ open, src, alt, onClose }: MediaLightboxProps) {
  const { prefersReducedMotion } = useMotion()
  const [ready, setReady] = useState(false)

  useEffect(() => setReady(true), [])
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [open, onClose])

  if (!ready) return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[9998] flex items-center justify-center overflow-hidden bg-black/70 backdrop-blur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="absolute inset-[-10%] bg-[radial-gradient(circle_at_20%_20%,rgba(0,186,182,0.2),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(159,247,239,0.2),transparent_50%),radial-gradient(circle_at_40%_80%,rgba(246,232,198,0.35),transparent_55%)] blur-3xl"
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 0.55 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="relative z-10 w-[min(92vw,1100px)] max-h-[90vh] overflow-hidden rounded-[32px] border border-white/20 bg-white/6 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, rotate: -3, y: 12 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, rotate: 0, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 12 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-gradient-to-br from-[var(--brand-turquoise-smoke)]/60 via-white/10 to-[var(--brand-turquoise)]/15">
              <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-contain" loading="lazy" />
            </div>

            <motion.button
              className="absolute right-4 top-4 rounded-full border border-white/25 bg-black/40 p-2 text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur"
              onClick={onClose}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              aria-label="Fermer l'agrandissement"
            >
              <X className="h-5 w-5" />
            </motion.button>

            {!prefersReducedMotion && (
              <motion.div
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.6, 0.9, 0.6], scale: [0.98, 1.02, 0.98] }}
                transition={{ duration: 5.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                <div className="absolute -left-10 top-1/3 h-40 w-40 rounded-full bg-[var(--brand-turquoise)]/18 blur-3xl" />
                <div className="absolute right-0 bottom-6 h-52 w-52 rounded-full bg-[var(--brand-turquoise-soft)]/20 blur-3xl" />
                <div className="absolute left-1/2 top-0 h-28 w-28 -translate-x-1/2 rounded-full bg-white/10 blur-2xl" />
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
