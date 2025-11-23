"use client"

import { motion } from "framer-motion"
import { craftTimeline } from "@/lib/about"

export type AboutCopy = {
  heroKicker?: string
  heroTitle?: string
  heroSubtitle?: string
  heroHighlights?: string[]
  ctaLabel?: string
}

const studioPillars = [
  { label: "Hydratation", value: "Rituels 72h avec bains mineraux et brumisateurs." },
  { label: "Lumiere", value: "Gradients et dimming concus pour vos salons et rooftops." },
  { label: "Conciergerie", value: "Installation, mise en scene et remise de soin sur place." },
]

const atelierCallouts = [
  "Dossiers palette avec echantillons tissu, peinture et senteurs.",
  "Notes conciergerie pour choreography de livraison et placement.",
  "Capsules de parfum accordees a chaque bouquet.",
]

export function AboutPage({
  heroKicker = "La Tulipe Turquoise atelier",
  heroTitle = "Art floral turquoise pour Kenitra et Rabat.",
  heroSubtitle = "Nous reunissons botanistes, parfumeurs et artistes lumiere pour creer des univers floraux concus au Maroc. Chaque installation voyage avec rituels d hydratation, capsules parfum et plan conciergerie.",
  heroHighlights = ["Atelier Kenitra et Rabat", "Rituels d hydratation et capsules parfum", "Conciergerie florale 7j/7 au Maroc"],
  ctaLabel = "Ecrire au concierge",
}: AboutCopy) {
  return (
    <main className="min-h-screen bg-background pt-28 md:pt-32 text-foreground">
      <HeroSection kicker={heroKicker} title={heroTitle} subtitle={heroSubtitle} highlights={heroHighlights} />
      <PillarsSection />
      <CalloutsSection />
      <TimelineSection />
      <CTASection ctaLabel={ctaLabel} />
    </main>
  )
}

function HeroSection({ kicker, title, subtitle, highlights }: { kicker: string; title: string; subtitle: string; highlights: string[] }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#02181b] via-[#053136] to-background py-24 text-white">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_0%,rgba(0,186,182,0.2),transparent_55%),radial-gradient(circle_at_80%_10%,rgba(159,247,239,0.25),transparent_55%)]" />
      </div>
      <FloralDrift />
      <div className="container relative z-10 mx-auto flex flex-col gap-12 px-4 text-center">
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.span
            className="mx-auto inline-flex items-center justify-center gap-3 rounded-full border border-white/25 px-5 py-2 text-[0.6rem] uppercase tracking-[0.5em] text-white/70"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.45, ease: "easeOut" }}
          >
            {kicker}
          </motion.span>
          <motion.h1
            className="text-4xl font-semibold text-white md:text-6xl"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6, ease: "easeOut" }}
          >
            {title}
          </motion.h1>
          <motion.p
            className="mx-auto max-w-3xl text-base text-white/75 md:text-lg"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.55, ease: "easeOut" }}
          >
            {subtitle}
          </motion.p>
        </motion.div>
        <motion.div
          className="flex flex-wrap justify-center gap-3"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.08, delayChildren: 0.45 },
            },
          }}
        >
          {highlights.map((highlight) => (
            <motion.span
              key={highlight}
              className="rounded-full border border-white/25 bg-white/5 px-5 py-2 text-[0.65rem] uppercase tracking-[0.3em] text-white/80"
              variants={{
                hidden: { opacity: 0, y: 12, scale: 0.98 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: "easeOut" } },
              }}
              whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.12)" }}
            >
              {highlight}
            </motion.span>
          ))}
        </motion.div>
        <motion.div
          className="mx-auto h-0.5 w-20 rounded-full bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.7)] to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.65, duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </section>
  )
}

function PillarsSection() {
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="rounded-[40px] border border-border/60 bg-background/90 p-8 shadow-[0_20px_60px_rgba(6,15,11,0.2)]">
        <motion.div
          className="grid gap-4 sm:grid-cols-3 sm:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {studioPillars.map((pillar) => (
            <motion.div
              key={pillar.label}
              className="flex flex-col gap-2 rounded-2xl border border-border/60 bg-white/5 p-4 text-left shadow-[0_10px_30px_rgba(0,0,0,0.12)] backdrop-blur-sm"
              variants={{
                hidden: { opacity: 0, y: 16, scale: 0.98 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: "easeOut" } },
              }}
              whileHover={{ y: -4, borderColor: "rgba(0,186,182,0.5)" }}
            >
              <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{pillar.label}</p>
              <p className="text-sm text-muted-foreground">{pillar.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function CalloutsSection() {
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="grid gap-6 md:grid-cols-[1fr,1.2fr]">
        <motion.div
          className="rounded-[32px] border border-border/60 bg-gradient-to-br from-[#f8f4ed] via-background to-background p-8 shadow-[0_25px_70px_rgba(6,15,11,0.25)]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Pourquoi ils reviennent</p>
          <h3 className="mt-4 text-3xl font-semibold">Des rituels guides du vase refroidi au parfum.</h3>
          <p className="mt-4 text-sm text-muted-foreground">
            Chaque geste est prepare et chronometre pour que le reveal soit aussi touchant que la composition.
          </p>
          <button className="mt-8 rounded-full border border-foreground/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-foreground transition hover:border-foreground">
            Planifier une visite
          </button>
        </motion.div>
        <motion.div
          className="rounded-[32px] border border-border/60 bg-background/85 p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Concierge dossier</p>
          <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
            {atelierCallouts.map((callout) => (
              <motion.li
                key={callout}
                className="rounded-2xl border border-border/60 bg-background/70 p-4"
                whileHover={{ y: -3, borderColor: "rgba(0,186,182,0.5)" }}
                transition={{ type: "spring", stiffness: 240, damping: 18 }}
              >
                {callout}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}

function TimelineSection() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="flex flex-col gap-3 text-center">
        <p className="text-xs uppercase tracking-[0.45em] text-muted-foreground">Chronologie</p>
        <h2 className="text-3xl font-semibold md:text-4xl">Etapes qui marquent notre maison</h2>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {craftTimeline.map((entry) => (
          <motion.div
            key={entry.year}
            className="rounded-3xl border border-border/60 bg-background/85 p-6 text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{entry.year}</p>
            <h3 className="mt-3 text-xl font-semibold">{entry.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{entry.copy}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function CTASection({ ctaLabel }: { ctaLabel: string }) {
  return (
    <section className="container mx-auto px-4 pb-24">
      <div className="rounded-[40px] border border-border/60 bg-gradient-to-br from-[#f8f4ed] via-background to-background p-12 text-center shadow-[0_30px_80px_rgba(6,15,11,0.3)]">
        <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Prochaine etape</p>
        <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Invitez La Tulipe Turquoise dans votre histoire</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground md:text-base">
          Partagez une playlist, un lieu ou un souvenir. Nous repondons avec croquis floraux, capsules parfum et plan conciergerie.
        </p>
        <button className="mt-8 rounded-full border border-foreground/40 px-8 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-foreground transition hover:border-foreground">
          {ctaLabel}
        </button>
      </div>
    </section>
  )
}

function FloralDrift() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 16 }).map((_, index) => (
        <motion.span
          key={index}
          className="absolute rounded-full bg-gradient-to-br from-[#f7d8c6] via-[#f2bcd4] to-transparent"
          style={{
            left: `${(index * 7) % 100}%`,
            top: `${(index * 9) % 70}%`,
            width: 40 + ((index * 11) % 40),
            height: 40 + ((index * 11) % 40),
            opacity: 0.3,
          }}
          animate={{
            y: ["5%", "-5%", "4%"],
            rotate: [0, 8, -6, 0],
          }}
          transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, delay: index * 0.5, ease: "easeInOut" }}
        />
      ))}
    </div>
  )
}
