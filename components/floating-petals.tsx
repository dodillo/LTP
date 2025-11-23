"use client"

import { memo } from "react"
import { motion } from "framer-motion"
import { useMotion } from "@/components/motion-provider"

export const FloatingPetals = memo(function FloatingPetals() {
  const { prefersReducedMotion } = useMotion()

  const items = Array.from({ length: 22 }).map((_, index) => ({
    id: index,
    left: `${(index * 7) % 100}%`,
    top: `${(index * 5 + 10) % 80}%`,
    size: 32 + ((index * 13) % 40),
    delay: index * 0.4,
  }))

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((item) => (
        <motion.span
          key={item.id}
          className="absolute rounded-full bg-gradient-to-br from-[rgba(0,186,182,0.28)] via-[rgba(159,247,239,0.2)] to-transparent"
          style={{
            left: item.left,
            top: item.top,
            width: item.size,
            height: item.size,
            opacity: 0.35,
          }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: ["6%", "-6%", "5%"],
                  rotate: [0, 10, -8, 0],
                }
          }
          transition={{
            duration: 18,
            repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY,
            delay: item.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
})
