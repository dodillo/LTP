"use client"

import { motion } from "framer-motion"
import { Droplet, Flower2, Sparkles } from "lucide-react"
import { useMotion } from "@/components/motion-provider"

const pillars = [
  {
    icon: <Sparkles className="h-5 w-5" />,
    title: "Turquoise aura",
    body: "A signature veil of turquoise light, glassy reflections, and mist that lets every petal glow.",
  },
  {
    icon: <Flower2 className="h-5 w-5" />,
    title: "Sculpted botanicals",
    body: "Architectural stems, sculpted vessels, and couture ribbons curated for cinematic reveals.",
  },
  {
    icon: <Droplet className="h-5 w-5" />,
    title: "Hydration rituals",
    body: "Mineral baths, atomisers, and scent capsules prepared in the atelier for each staging.",
  },
]

const gallery = [
  { src: "/luxury-elegant-flower-arrangement-professional-pho.jpg", alt: "Turquoise glow arrangement" },
  { src: "/neon-cyan-bright-flowers-arrangement-modern.jpg", alt: "Cyan floral sculpture" },
  { src: "/seasonal-mixed-flowers-bouquet-arrangement-profess.jpg", alt: "Seasonal bouquet closeup" },
]

export function BrandIdentity() {
  const { prefersReducedMotion } = useMotion()

  return (
    <section className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(0,186,182,0.14),transparent_55%),radial-gradient(circle_at_80%_20%,rgba(159,247,239,0.18),transparent_60%)]"
          animate={prefersReducedMotion ? undefined : { scale: [1, 1.03, 1], rotate: [0, 1.5, -1.5, 0] }}
          transition={{ duration: 18, repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      </div>

      <div className="container relative z-10 mx-auto flex flex-col gap-14 px-4 lg:flex-row lg:items-center lg:gap-16">
        <motion.div
          className="w-full max-w-3xl space-y-6 lg:max-w-2xl xl:max-w-3xl"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[0.65rem] uppercase tracking-[0.4em] text-[var(--brand-turquoise-deep)] shadow-[0_18px_50px_rgba(0,186,182,0.22)] backdrop-blur">
            La Tulipe Turquoise
          </span>
          <h2 className="font-serif text-4xl text-foreground md:text-5xl">
            Floral worlds painted in turquoise light and perfumed mist.
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            We choreograph florals like scenography: turquoise halos, mirrored pools, and botanical silhouettes that
            breathe with the room. No merchandising—just atmosphere, emotion, and couture-level craft.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-[repeat(auto-fit,minmax(220px,1fr))] xl:gap-7">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                className="flex h-full min-h-[210px] flex-col gap-3 rounded-2xl border border-[var(--brand-turquoise)]/25 bg-[var(--brand-turquoise-smoke)]/80 p-4 text-left shadow-[0_18px_40px_rgba(5,25,21,0.15)] backdrop-blur sm:min-h-[230px] sm:gap-4 sm:p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={prefersReducedMotion ? undefined : { y: -8, scale: 1.02, boxShadow: "0 24px 60px rgba(5,25,21,0.25)" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: index * 0.05, duration: 0.45 }}
              >
                <div className="flex items-center gap-3 text-[var(--brand-turquoise-deep)]">
                  <span className="rounded-full bg-white/70 p-2 text-[var(--brand-ink)] shadow-inner">{pillar.icon}</span>
                  <p className="text-[0.7rem] uppercase tracking-[0.14em] leading-snug text-left sm:text-[0.75rem] sm:tracking-[0.18em]">
                    {pillar.title}
                  </p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/85 text-pretty sm:mt-4 sm:text-[0.95rem]">
                  {pillar.body}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
          {gallery.map((item, index) => (
            <motion.div
              key={item.alt}
              className={`relative overflow-hidden rounded-[28px] border border-white/15 bg-white/70 shadow-[0_28px_80px_rgba(5,25,21,0.18)] ${
                index === 0 ? "sm:row-span-2" : ""
              }`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.02, rotate: index % 2 === 0 ? -1 : 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: index * 0.08, duration: 0.5, ease: "easeOut" }}
            >
              <motion.img
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-cover"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: [1, 1.04, 1],
                      }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 14,
                  repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-black/30 px-3 py-1 text-[0.6rem] uppercase tracking-[0.3em] text-white">
                Turquoise study
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
