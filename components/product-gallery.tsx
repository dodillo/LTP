"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import gsap from "gsap"

interface ProductGalleryProps {
  images: string[]
}

export function ProductGallery({ images }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const mainImageRef = useRef<HTMLImageElement>(null)

  const slideVariants = {
    enter: (direction: number) => ({
      clipPath: direction > 0 ? "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" : "polygon(0 0, 0 0, 0 100%, 0 100%)",
      opacity: 0,
    }),
    center: {
      clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
      opacity: 1,
    },
    exit: (direction: number) => ({
      clipPath: direction > 0 ? "polygon(0 0, 0 0, 0 100%, 0 100%)" : "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
      opacity: 0,
    }),
  }

  const paginate = (newDirection: number) => {
    setDirection(newDirection)
    setSelectedIndex((prev) => (prev + newDirection + images.length) % images.length)
  }

  useEffect(() => {
    if (!containerRef.current) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current!.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const tweenVars = {
        "--mouse-x": x,
        "--mouse-y": y,
        duration: 0.3,
      }

      gsap.to(containerRef.current, tweenVars)
    }

    containerRef.current.addEventListener("mousemove", handleMouseMove)
    return () => containerRef.current?.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="space-y-6">
      {/* Main gallery with liquid transition */}
      <div
        ref={containerRef}
        className="relative w-full aspect-square bg-gradient-to-br from-[#01262b] via-[#02383f] to-[#01262b] rounded-2xl overflow-hidden group border border-white/10"
      >
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              "linear-gradient(45deg, #0cb0c0 0%, transparent 50%)",
              "linear-gradient(45deg, transparent 0%, #73f5ff 50%)",
              "linear-gradient(45deg, #0cb0c0 0%, transparent 50%)",
            ],
          }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
        />

        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={selectedIndex}
            className="absolute inset-0 relative"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              clipPath: { duration: 0.6, ease: "easeInOut" },
              opacity: { duration: 0.3 },
            }}
          >
              <Image
                ref={mainImageRef}
                src={images[selectedIndex] || "/placeholder.svg"}
                alt={`Product view ${selectedIndex + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                unoptimized
              />

            <motion.div
              className="absolute inset-0"
              animate={{
                boxShadow: [
                  "inset 0 0 40px rgba(9, 147, 160, 0.18), inset 0 0 20px rgba(111, 245, 255, 0.08)",
                  "inset 0 0 60px rgba(9, 147, 160, 0.28), inset 0 0 30px rgba(111, 245, 255, 0.15)",
                  "inset 0 0 40px rgba(9, 147, 160, 0.18), inset 0 0 20px rgba(111, 245, 255, 0.08)",
                ],
              }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
            />
          </motion.div>
        </AnimatePresence>

        {images.length > 1 && (
          <>
            <motion.button
              className="absolute left-6 top-1/2 -translate-y-1/2 z-10 p-4 rounded-full bg-gradient-to-r from-[#048396]/35 to-[#72f5ff]/35 border border-[#048396]/50 text-white backdrop-blur-sm hover:border-[#048396]/70 group/btn"
              onClick={() => paginate(-1)}
              whileHover={{
                scale: 1.15,
                boxShadow: "0 0 30px rgba(4, 147, 150, 0.6)",
              }}
              whileTap={{ scale: 0.85 }}
            >
              <svg
                className="w-6 h-6 group-hover/btn:translate-x-[-2px] transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            <motion.button
              className="absolute right-6 top-1/2 -translate-y-1/2 z-10 p-4 rounded-full bg-gradient-to-r from-[#048396]/35 to-[#72f5ff]/35 border border-[#048396]/50 text-white backdrop-blur-sm hover:border-[#048396]/70 group/btn"
              onClick={() => paginate(1)}
              whileHover={{
                scale: 1.15,
                boxShadow: "0 0 30px rgba(4, 147, 150, 0.6)",
              }}
              whileTap={{ scale: 0.85 }}
            >
              <svg
                className="w-6 h-6 group-hover/btn:translate-x-[2px] transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </>
        )}

        <motion.div
          className="absolute bottom-6 right-6 px-4 py-2 rounded-lg bg-slate-900/80 border border-cyan-500/30 text-cyan-400 font-mono text-sm backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {selectedIndex + 1}/{images.length}
        </motion.div>
      </div>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-3">
          {images.map((image, idx) => (
            <motion.button
              key={idx}
              onClick={() => {
                setDirection(idx > selectedIndex ? 1 : -1)
                setSelectedIndex(idx)
              }}
                className={`flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden relative group border-2 transition-all ${
                  selectedIndex === idx
                    ? "border-[#0cb0c0] shadow-lg shadow-[#0cb0c0]/40"
                    : "border-slate-600 hover:border-cyan-500/50"
                }`}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.92 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`Thumbnail ${idx + 1}`}
                fill
                sizes="96px"
                className="object-cover"
                unoptimized
              />

              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-transparent pointer-events-none"
                animate={
                  selectedIndex === idx
                    ? {
                        background: [
                          "linear-gradient(45deg, rgba(12,176,192,0) 0%, rgba(115,245,255,0) 50%, rgba(12,176,192,0) 100%)",
                          "linear-gradient(45deg, rgba(12,176,192,0.35) 0%, rgba(115,245,255,0.35) 50%, rgba(12,176,192,0.35) 100%)",
                          "linear-gradient(45deg, rgba(12,176,192,0) 0%, rgba(115,245,255,0) 50%, rgba(12,176,192,0) 100%)",
                        ],
                      }
                    : {}
                }
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              />

              {/* Play indicator for multiple images */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors"
                whileHover={{ opacity: 1 }}
              />
            </motion.button>
          ))}
        </div>
      )}
    </div>
  )
}
