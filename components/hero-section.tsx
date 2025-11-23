"use client"

import { useMemo, useRef, type PointerEvent as ReactPointerEvent } from "react"
import Link from "next/link"
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion"
import { ArrowUpRight, Sparkles } from "lucide-react"
import { useMotion as useMotionPreferences } from "@/components/motion-provider"

type HeroProps = {
  kicker?: string
  title?: string
  subtitle?: string
  ctaPrimaryLabel?: string
  ctaPrimaryHref?: string
  ctaSecondaryLabel?: string
  ctaSecondaryHref?: string
  stats?: Array<{ label: string; value: string }>
}

const DEFAULT_STATS = [
  { label: "Livraison jour-meme", value: "Kenitra Â· Rabat" },
  { label: "Conciergerie florale Maroc", value: "Concierge 7j/7" },
  { label: "Fermes et producteurs marocains", value: "Filieres locales tracables" },
]

export function HeroSection({
  kicker = "La Tulipe Turquoise atelier",
  title = "Univers floraux signature pour Kenitra et Rabat.",
  subtitle = "Pour vos receptions et adresses privees au Maroc, nous composons des scenographies luxuriantes, infusees de turquoise et pensees sur-mesure avec des fleurs locales et dexception.",
  ctaPrimaryLabel = "View Collections",
  ctaPrimaryHref = "/products",
  ctaSecondaryLabel = "Meet Your Concierge",
  ctaSecondaryHref = "/contact",
  stats = DEFAULT_STATS,
}: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const imageRef = useRef<HTMLDivElement | null>(null)
  const { prefersReducedMotion } = useMotionPreferences()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end center"],
  })

  const rawPointerX = useMotionValue(0)
  const rawPointerY = useMotionValue(0)
  const pointerX = useSpring(rawPointerX, { stiffness: 120, damping: 20 })
  const pointerY = useSpring(rawPointerY, { stiffness: 120, damping: 20 })
  const rotateX = useTransform(pointerY, [-180, 180], [12, -12])
  const rotateY = useTransform(pointerX, [-180, 180], [-12, 12])
  const imageLift = useTransform(scrollYProgress, [0, 1], [0, -140])
  const textDrift = useTransform(scrollYProgress, [0, 1], [0, -80])
  const haloShift = useTransform(scrollYProgress, [0, 1], [0, 120])

  const gradientPositions = useMemo(
    () => [
      { top: "-10%", left: "10%", size: 380, opacity: 0.5 },
      { top: "30%", left: "70%", size: 280, opacity: 0.45 },
      { top: "70%", left: "15%", size: 320, opacity: 0.4 },
    ],
    []
  )
  const floatingSpecs = useMemo(
    () => [
      { top: "18%", left: "12%", delay: 0 },
      { top: "26%", left: "78%", delay: 0.5 },
      { top: "62%", left: "24%", delay: 1.1 },
      { top: "74%", left: "68%", delay: 1.6 },
    ],
    []
  )

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !imageRef.current) return
    const bounds = imageRef.current.getBoundingClientRect()
    const relativeX = event.clientX - (bounds.left + bounds.width / 2)
    const relativeY = event.clientY - (bounds.top + bounds.height / 2)
    rawPointerX.set(relativeX)
    rawPointerY.set(relativeY)
  }

  const resetPointer = () => {
    rawPointerX.set(0)
    rawPointerY.set(0)
  }

  const motionValueOrStatic = (value: MotionValue<number>, fallback: number) => (prefersReducedMotion ? fallback : value)

  return (
    <section ref={sectionRef} className="relative overflow-hidden pt-32 pb-28 brand-gradient">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute inset-x-0 top-0 h-[700px]"
          style={{
            backgroundImage: "url('/hero-florist.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "saturate(1.05)",
            maskImage: "linear-gradient(to bottom, rgba(0,0,0,1), rgba(0,0,0,0.55), rgba(0,0,0,0))",
            WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1), rgba(0,0,0,0.55), rgba(0,0,0,0))",
          }}
          animate={prefersReducedMotion ? undefined : { scale: [1, 1.02, 1] }}
          transition={{ duration: 18, repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-[#021518]/70 via-[#032a2d]/60 to-background/30"
          style={{ y: motionValueOrStatic(haloShift, 0) }}
          animate={{ opacity: [0.7, 0.9, 0.7] }}
          transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        {!prefersReducedMotion &&
          floatingSpecs.map((spec, index) => (
            <motion.span
              key={index}
              className="absolute h-2 w-2 rounded-full bg-[var(--brand-turquoise)] shadow-[0_0_18px_rgba(0,186,182,0.6)]"
              style={{ top: spec.top, left: spec.left }}
              animate={{ y: [0, -12, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 6 + index, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: spec.delay }}
            />
          ))}
        {gradientPositions.map((gradient, index) => (
          <motion.span
            key={index}
            className="absolute rounded-full bg-gradient-to-br from-[var(--brand-turquoise)]/30 via-white/5 to-transparent"
            style={{
              width: gradient.size,
              height: gradient.size,
              top: gradient.top,
              left: gradient.left,
              opacity: gradient.opacity,
              filter: "blur(50px)",
            }}
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 14 + index * 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="container relative z-10 mx-auto flex min-h-[80vh] flex-col justify-center px-4">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1fr),minmax(0,1.3fr)]">
          <motion.div
            className="space-y-10"
            style={{ y: motionValueOrStatic(textDrift, 0) }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <motion.span
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/20 px-4 py-2 text-[0.65rem] uppercase tracking-[0.35em] text-white/80 shadow-[0_20px_50px_rgba(0,186,182,0.2)] backdrop-blur"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--brand-turquoise-soft)]" />
              {kicker}
            </motion.span>

            <motion.h1
              className="font-serif text-4xl leading-tight text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.35)] sm:text-5xl lg:text-6xl xl:text-[4.5rem]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8, ease: "easeOut" }}
            >
              {title}
            </motion.h1>

            <motion.p
              className="max-w-xl text-lg leading-relaxed text-white/85 drop-shadow-[0_10px_25px_rgba(0,0,0,0.4)] sm:text-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.8, ease: "easeOut" }}
            >
              {subtitle}
            </motion.p>

            <motion.div
              className="flex flex-col gap-4 sm:flex-row sm:items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.8, ease: "easeOut" }}
            >
              <Link href={ctaPrimaryHref}>
                <motion.button
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[linear-gradient(120deg,rgba(255,255,255,0.26),rgba(0,186,182,0.6))] px-8 py-3 text-lg font-medium text-white shadow-[0_25px_55px_rgba(0,186,182,0.3)] transition-colors"
                  whileHover={{ scale: prefersReducedMotion ? 1 : 1.03 }}
                  whileTap={{ scale: prefersReducedMotion ? 1 : 0.97 }}
                >
                  {ctaPrimaryLabel}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </motion.button>
              </Link>

              <Link href={ctaSecondaryHref}>
                <motion.button
                  className="rounded-full border border-white/40 px-8 py-3 text-lg font-medium text-white/90 transition-colors hover:border-[var(--brand-turquoise-soft)]"
                  whileHover={{ scale: prefersReducedMotion ? 1 : 1.02 }}
                  whileTap={{ scale: prefersReducedMotion ? 1 : 0.98 }}
                >
                  {ctaSecondaryLabel}
                </motion.button>
              </Link>
            </motion.div>

          <motion.div
            className="grid gap-6 border-t border-white/15 pt-8 text-white sm:grid-cols-3"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.1, delayChildren: 0.65 },
              },
            }}
          >
            {(stats ?? DEFAULT_STATS).map((stat) => (
              <motion.div
                key={stat.label}
                className="space-y-2 rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur shadow-[0_15px_45px_rgba(0,186,182,0.25)]"
                whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.02, boxShadow: "0 18px 55px rgba(0,186,182,0.35)" }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                }}
              >
                  <p className="text-[0.62rem] uppercase tracking-[0.35em] text-white/70">{stat.label}</p>
                  <p className="text-base font-medium text-white drop-shadow-[0_10px_25px_rgba(0,186,182,0.35)]">{stat.value}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            ref={imageRef}
            className="relative w-full"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            onPointerMove={handlePointerMove}
            onPointerLeave={resetPointer}
          >
            <motion.div
              className="absolute -inset-y-24 right-[-32%] hidden rounded-[4rem] bg-[radial-gradient(circle_at_top,rgba(203,116,230,0.45),rgba(253,186,116,0.25)_35%,rgba(0,0,0,0)_80%)] blur-3xl lg:block"
              style={{ y: motionValueOrStatic(imageLift, 0) }}
              animate={prefersReducedMotion ? { opacity: 0.45 } : { opacity: [0.35, 0.55, 0.35] }}
              transition={{ duration: prefersReducedMotion ? 0 : 18, repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            />

            <div className="relative mx-auto flex w-full max-w-[28rem] justify-center sm:max-w-[30rem] lg:max-w-[36rem] xl:max-w-[40rem] lg:justify-end" />
          </motion.div>
        </div>
      </div>

      <motion.div
        className="pointer-events-none absolute bottom-6 left-1/2 z-20 flex w-[min(90vw,26rem)] -translate-x-1/2 flex-wrap items-center justify-center gap-2 rounded-full bg-white/15 px-4 py-2 text-[0.7rem] uppercase leading-tight tracking-[0.18em] text-center text-white drop-shadow-[0_20px_45px_rgba(0,186,182,0.7)] backdrop-blur-sm sm:px-5 sm:py-3 sm:text-xs sm:tracking-[0.22em] md:bottom-10 md:w-auto md:text-sm md:tracking-[0.28em]"
        animate={{
          y: prefersReducedMotion ? 0 : [0, 8, 0],
          opacity: prefersReducedMotion ? 1 : [0.92, 1, 0.92],
          boxShadow: prefersReducedMotion ? undefined : ["0 10px 30px rgba(0,186,182,0.35)", "0 16px 45px rgba(0,186,182,0.55)", "0 10px 30px rgba(0,186,182,0.35)"],
        }}
        transition={{ duration: 2.8, repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        S'immerger - Decouvrir - Se faire plaisir
      </motion.div>
    </section>
  )
}




