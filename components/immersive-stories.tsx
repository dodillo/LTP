"use client"

import { useMemo, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Droplet, Sparkle, Wind } from "lucide-react"
import { useMotion as useMotionPreferences } from "@/components/motion-provider"

const STORIES = [
  {
    title: "Atlas Veil",
    subtitle: "Sunset vows · Ouirgane",
    description:
      "Brushing the High Atlas light with mint-infused mist, turquoise ribbons, and glass pools that mirror the ridgelines.",
    image: "/neon-cyan-bright-flowers-arrangement-modern.jpg",
    highlights: ["Mountain mist", "Frosted glass basins", "Sillage: orange blossom cedar"],
  },
  {
    title: "Medina Opaline",
    subtitle: "Riad soir · Marrakech",
    description:
      "Zellige reflections, hennah-washed petals, and opaline lanterns casting lattice shadows while fig-amber oud drifts through the arches.",
    image: "/dark-purple-flowers-arrangement-luxury.jpg",
    highlights: ["Opaline lanterns", "Shadow-play petals", "Sillage: fig amber oud"],
  },
  {
    title: "Atlantic Drift",
    subtitle: "Garden dinner · Rabat corniche",
    description:
      "Sea-salted mists over turquoise gauze, hydrangeas catching ocean spray, and submerged soundscapes humming beneath the tablescape.",
    image: "/soft-pastel-flowers-peaceful.jpg",
    highlights: ["Marine glow", "Frosted glass vessels", "Sillage: neroli sea-salt"],
  },
]

export function ImmersiveStories() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const { prefersReducedMotion } = useMotionPreferences()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const backgroundShift = useTransform(scrollYProgress, [0, 1], ["0%", prefersReducedMotion ? "0%" : "-15%"])
  const shimmerOpacity = useTransform(scrollYProgress, [0, 1], [0.25, 0.45])

  const badges = useMemo(
    () => [
      { label: "Lumiere turquoise", icon: <Sparkle className="h-4 w-4" /> },
      { label: "Brume sonore", icon: <Wind className="h-4 w-4" /> },
      { label: "Hydro florals", icon: <Droplet className="h-4 w-4" /> },
    ],
    []
  )

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background"
          style={{ y: backgroundShift }}
        />
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(12,176,192,0.2),transparent_55%),radial-gradient(circle_at_80%_10%,rgba(111,245,255,0.18),transparent_55%),radial-gradient(circle_at_50%_80%,rgba(188,255,248,0.15),transparent_60%)]"
          style={{ opacity: shimmerOpacity }}
        />
      </div>

      <div className="container relative z-10 mx-auto max-w-6xl px-4">
        <div className="mb-12 flex flex-col gap-4 text-center">
          <motion.span
            className="mx-auto inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-background/70 px-5 py-2 text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground backdrop-blur"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Tableaux vivants
          </motion.span>
          <motion.h2
            className="font-serif text-3xl text-foreground md:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
          >
            Trois scenes coupees dans la brume turquoise.
          </motion.h2>
          <motion.div
            className="flex flex-wrap justify-center gap-3 text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
          >
            {badges.map((badge) => (
              <span key={badge.label} className="inline-flex items-center gap-2 rounded-full border border-foreground/10 px-4 py-2">
                <span className="text-accent">{badge.icon}</span>
                {badge.label}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="space-y-16">
          {STORIES.map((story, index) => (
            <motion.article
              key={story.title}
              className="relative overflow-hidden rounded-[2.25rem] border border-foreground/10 bg-background/70 shadow-[0_30px_70px_rgba(9,164,176,0.12)] backdrop-blur"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.1 * index, duration: 0.7, ease: "easeOut" }}
            >
              <div className="grid gap-8 p-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:p-10">
                <div className="relative overflow-hidden rounded-[1.75rem] border border-foreground/15">
                  <motion.img
                    src={story.image}
                    alt={story.title}
                    className="h-full w-full object-cover"
                    animate={prefersReducedMotion ? undefined : { scale: [1, 1.04, 1] }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 16,
                      repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.div
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/40 to-transparent p-5 text-white"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: 0.15, duration: 0.6, ease: "easeOut" }}
                  >
                    <p className="text-[0.65rem] uppercase tracking-[0.28em] text-white/70">{story.subtitle}</p>
                    <p className="mt-1 font-serif text-2xl">{story.title}</p>
                  </motion.div>
                </div>

                <div className="flex flex-col justify-center gap-5">
                  <p className="text-base text-muted-foreground">{story.description}</p>
                  <div className="flex flex-wrap gap-3 text-[0.65rem] uppercase tracking-[0.28em] text-muted-foreground">
                    {story.highlights.map((highlight) => (
                      <span key={highlight} className="rounded-full border border-foreground/15 px-4 py-2">
                        {highlight}
                      </span>
                    ))}
                  </div>
                  <motion.div
                    className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-foreground"
                    whileHover={{ gap: prefersReducedMotion ? 8 : 12 }}
                  >
                    Demander la fiche creative
                    <motion.span
                      className="inline-block h-px w-10 bg-foreground/40"
                      animate={prefersReducedMotion ? undefined : { width: [40, 64, 40] }}
                      transition={{ duration: 2.4, repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                    />
                  </motion.div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
