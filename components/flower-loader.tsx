"use client"

import { useMemo } from "react"
import { motion, type HTMLMotionProps } from "framer-motion"
import { useMotion } from "./motion-provider"

type FlowerLoaderProps = {
  label?: string
  helper?: string | null
  compact?: boolean
}

export function FlowerLoader({
  label = "Composition florale en cours",
  helper = "Nous arrangeons chaque p\u00e9tale pour vous.",
  compact = false,
}: FlowerLoaderProps) {
  const { prefersReducedMotion } = useMotion()

  const petals = useMemo(
    () =>
      Array.from({ length: 10 }, (_, index) => ({
        angle: (360 / 10) * index,
        delay: index * 0.08,
      })),
    []
  )

  const spinAnimation: Partial<HTMLMotionProps<"div">> = prefersReducedMotion
    ? {}
    : {
        animate: { rotate: 360 },
        transition: { duration: 14, ease: "linear" as const, repeat: Number.POSITIVE_INFINITY },
      }

  const pulseAnimation: Partial<HTMLMotionProps<"div">> = prefersReducedMotion
    ? {}
    : {
        animate: { scale: [0.92, 1.04, 0.92], opacity: [0.4, 0.9, 0.4] },
        transition: { duration: 4, ease: [0.42, 0, 0.58, 1] as const, repeat: Number.POSITIVE_INFINITY },
      }

  const bloomAnimation: Partial<HTMLMotionProps<"div">> = prefersReducedMotion
    ? {}
    : {
        animate: { scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] },
        transition: { duration: 3.2, ease: [0.42, 0, 0.58, 1] as const, repeat: Number.POSITIVE_INFINITY },
      }

  const size = compact ? "h-16 w-16" : "h-28 w-28"

  return (
    <div className="flex flex-col items-center gap-4 text-center" role="status" aria-live="polite">
      <div className={`relative ${size}`}>
        <motion.div
          className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(0,186,182,0.25),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(246,232,198,0.28),transparent_60%)] blur-2xl"
          {...pulseAnimation}
        />

        <motion.div className="absolute inset-0" {...spinAnimation}>
          {petals.map((petal) => (
            <motion.span
              key={petal.angle}
              className="absolute left-1/2 top-1/2 h-14 w-6 -translate-x-1/2 -translate-y-[115%] rounded-[999px] bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.62),transparent_55%),linear-gradient(160deg,var(--brand-turquoise),var(--brand-turquoise-soft))] shadow-[0_10px_28px_rgba(0,186,182,0.2)]"
              style={{ rotate: `${petal.angle}deg`, transformOrigin: "50% 120%" }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      scale: [1, 1.04, 1],
                      opacity: [0.82, 1, 0.82],
                    }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 2.8, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY, delay: petal.delay }
              }
            />
          ))}
        </motion.div>

        <motion.div
          className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.72),transparent_50%),linear-gradient(140deg,var(--brand-turquoise-soft),var(--brand-turquoise))] shadow-[0_12px_30px_rgba(0,186,182,0.25)]"
          {...bloomAnimation}
        />

        <motion.div
          className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--brand-turquoise)]/40"
          {...pulseAnimation}
        />
      </div>

      <div className="space-y-1">
        <p className="text-[0.7rem] uppercase tracking-[0.3em] text-[var(--brand-turquoise-deep)]">{label}</p>
        {helper ? <p className="text-sm text-muted-foreground">{helper}</p> : null}
      </div>
    </div>
  )
}
