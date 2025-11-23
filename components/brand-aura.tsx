"use client"

import { motion } from "framer-motion"

const auraBlobs = Array.from({ length: 6 }).map((_, index) => ({
  id: index,
  size: 200 + index * 35,
  left: `${(index * 18) % 100}%`,
  top: `${(index * 22) % 80}%`,
  delay: index * 0.6,
}))

export function BrandAura() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      {auraBlobs.map((blob) => (
        <motion.span
          key={blob.id}
          className="absolute rounded-full opacity-30"
          style={{
            left: blob.left,
            top: blob.top,
            width: blob.size,
            height: blob.size,
            background: "radial-gradient(circle, rgba(61,183,164,0.45) 0%, rgba(61,183,164,0) 65%)",
            filter: "blur(40px)",
          }}
          animate={{
            y: ["-4%", "4%", "-2%"],
            x: ["-2%", "3%", "-1%"],
          }}
          transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, delay: blob.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  )
}
