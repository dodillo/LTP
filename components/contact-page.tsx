"use client"

import type { ReactNode } from "react"
import { motion } from "framer-motion"
import { useMotion } from "@/components/motion-provider"
import { FloatingPetals } from "@/components/floating-petals"
import { PageTransition } from "@/components/page-transition"

type ContactPageProps = {
  heroKicker?: string
  heroTitle?: string
  heroSubtitle?: string
  hotlinePrimary?: string
  hotlineSecondary?: string
}

const studios = [
  {
    city: "Kenitra",
    tag: "Atelier rive Sebou",
    address: "13 Avenue Mohamed Diouri, Kenitra",
    phone: "+212 5 37 00 31 20",
    email: "kenitra@latulipeturquoise.ma",
  },
  {
    city: "Rabat",
    tag: "Salon Agdal",
    address: "8 Rue Oukaimeden, Quartier Agdal, Rabat",
    phone: "+212 5 37 70 41 90",
    email: "rabat@latulipeturquoise.ma",
  },
]

const highlights = [
  {
    title: "Conciergerie 7j/7",
    body: "Reponse sous 2h pour briefs, moodboards ou urgences evenements.",
  },
  {
    title: "Logistique Maroc",
    body: "Coordination lieux, circulation et livraison refroidie sur Kenitra et Rabat.",
  },
  {
    title: "Apercu floral",
    body: "Palette, senteurs et croquis envoyes avant validation finale.",
  },
]

export function ContactPage({
  heroKicker = "La Tulipe Turquoise · Kenitra · Rabat",
  heroTitle = "Conciergerie florale au Maroc",
  heroSubtitle = "Deux studios au Maroc pour scenographier vos mariages, receptions privees ou plateaux editoriaux. Reponse personnalisee en moins de deux heures, puis accompagnement jusqu a la derniere rose.",
  hotlinePrimary = "+212 6 64 42 33 44",
  hotlineSecondary = "+212 6 66 21 18 90",
}: ContactPageProps) {
  return (
    <PageTransition>
      <main className="min-h-screen bg-background text-foreground">
        <HeroSection kicker={heroKicker} title={heroTitle} subtitle={heroSubtitle} hotlinePrimary={hotlinePrimary} hotlineSecondary={hotlineSecondary} />
        <StudiosSection />
        <ContactSection hotlinePrimary={hotlinePrimary} hotlineSecondary={hotlineSecondary} />
      </main>
    </PageTransition>
  )
}

function HeroSection({
  kicker,
  title,
  subtitle,
  hotlinePrimary,
  hotlineSecondary,
}: {
  kicker: string
  title: string
  subtitle: string
  hotlinePrimary: string
  hotlineSecondary: string
}) {
  const { prefersReducedMotion } = useMotion()
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
  }

  return (
    <motion.section
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#031c1f] via-[#053136] to-background py-24 md:py-28 text-white"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
    >
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(0,186,182,0.22),transparent_55%),radial-gradient(circle_at_80%_20%,rgba(159,247,239,0.2),transparent_55%)]"
        animate={prefersReducedMotion ? undefined : { scale: [1, 1.04, 1], opacity: [0.9, 1, 0.9] }}
        transition={{ duration: 18, repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <FloatingPetals />
      <motion.div className="container relative z-10 mx-auto grid gap-10 px-4 md:grid-cols-[1.2fr,0.8fr] md:items-center" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}>
        <motion.div className="space-y-5" variants={fadeIn}>
          <motion.p variants={fadeIn} className="text-xs uppercase tracking-[0.5em] text-[var(--brand-turquoise-soft)]">{kicker}</motion.p>
          <motion.h1 variants={fadeIn} className="text-4xl font-semibold leading-tight md:text-5xl">{title}</motion.h1>
          <motion.p variants={fadeIn} className="max-w-2xl text-base text-white/80 md:text-lg">{subtitle}</motion.p>
          <motion.div className="flex flex-wrap gap-3 text-sm text-white/80" variants={fadeIn} animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }} transition={{ duration: 10, repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }}>
            <Badge>Hotline directe {hotlinePrimary}</Badge>
            <Badge>Livraison jour-meme Kenitra · Rabat</Badge>
            <Badge>Equipe bilingue FR/AR</Badge>
          </motion.div>
        </motion.div>
        <motion.div className="rounded-[28px] border border-white/15 bg-white/10 p-6 shadow-[0_25px_70px_rgba(5,25,21,0.25)] backdrop-blur" variants={fadeIn} whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.02 }}>
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.4em] text-[var(--brand-turquoise-soft)]">Contact express</p>
            <div className="space-y-3 text-white/85">
              <p className="text-lg font-semibold">Concierge Rabat · {hotlinePrimary}</p>
              <p className="text-lg font-semibold">Concierge Kenitra · {hotlineSecondary}</p>
              <p className="text-sm text-white/70">
                Envoyez vos moodboards ou videos par WhatsApp, nous partageons une palette et un devis en 2 heures
                ouvrables.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

function StudiosSection() {
  const { prefersReducedMotion } = useMotion()

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="flex flex-col gap-3">
        <p className="text-xs uppercase tracking-[0.45em] text-[var(--brand-turquoise-deep)]">Studios au Maroc</p>
        <h2 className="text-3xl font-semibold md:text-4xl">Rencontrez-nous a Kenitra ou Rabat</h2>
        <p className="max-w-2xl text-muted-foreground">
          Showroom intime pour echantillons de fleurs fraiches, test lumiere et senteurs. Visites sur rendez-vous pour
          les productions editoriales et evenements prives.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {studios.map((studio, index) => (
          <motion.div
            key={studio.city}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.01 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
            className="rounded-[28px] border border-[var(--brand-turquoise)]/25 bg-[var(--brand-turquoise-smoke)]/70 p-6 shadow-[0_18px_55px_rgba(5,25,21,0.12)]"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-[var(--brand-turquoise-deep)]">{studio.city}</p>
                <h3 className="mt-2 text-xl font-semibold">{studio.tag}</h3>
              </div>
              <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs tracking-wide text-white/85">
                Sur rendez-vous
              </span>
            </div>
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <p>{studio.address}</p>
              <p>{studio.phone}</p>
              <p>{studio.email}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function ContactSection({ hotlinePrimary, hotlineSecondary }: { hotlinePrimary: string; hotlineSecondary: string }) {
  const { prefersReducedMotion } = useMotion()

  return (
    <section className="container mx-auto px-4 pb-16 md:pb-20">
      <div className="rounded-[36px] border border-white/15 bg-white/80 p-6 shadow-[0_25px_80px_rgba(5,25,21,0.14)] md:p-10">
        <div className="grid gap-10 md:grid-cols-[1.15fr,0.85fr] md:items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.01 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.4em] text-[var(--brand-turquoise-deep)]">Brief floral</p>
              <h3 className="text-3xl font-semibold">Decrivez votre occasion</h3>
              <p className="text-sm text-muted-foreground">
                Mariage sur la cote, diner prive a Rabat, editorial mode a Kenitra. Partagez les lieux, couleurs, budget
                et dates clefs; nous revenons avec une proposition en 48h.
              </p>
            </div>
            <form className="space-y-4">
              <Field id="name" label="Nom complet" placeholder="Amine El Idrissi" />
              <Field id="email" label="Email" type="email" placeholder="contact@latulipeturquoise.ma" />
              <Field id="phone" label="Telephone" placeholder="+212 6 64 42 33 44" />
              <Field id="message" label="Votre message" as="textarea" rows={4} placeholder="Lieu, date, palette, nombre d invites..." />
              <button
                type="submit"
                className="w-full rounded-full border border-[var(--brand-turquoise)]/40 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.35),transparent_45%),linear-gradient(130deg,var(--brand-turquoise),var(--brand-turquoise-deep))] px-6 py-3 text-sm font-semibold uppercase tracking-[0.28em] text-white shadow-[0_20px_50px_rgba(0,186,182,0.28)] transition hover:brightness-110"
              >
                Envoyer ma demande
              </button>
              <p className="text-xs uppercase tracking-[0.25em] text-[var(--brand-turquoise-deep)]">
                Reponse sous 2 heures ouvrables
              </p>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.01 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="rounded-[28px] border border-[var(--brand-turquoise)]/25 bg-[var(--brand-turquoise-smoke)]/80 p-6 shadow-[0_18px_55px_rgba(5,25,21,0.12)]"
          >
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--brand-turquoise-deep)]">Hotline Maroc</p>
              <div className="space-y-2">
                <h4 className="text-2xl font-semibold text-foreground">{hotlinePrimary}</h4>
                <p className="text-sm text-muted-foreground">
                  WhatsApp audio/video accepte. Merci de preciser Kenitra ou Rabat, date, nombre d invites et style.
                </p>
              </div>
              <div className="space-y-3 rounded-[20px] border border-white/20 bg-white/10 p-4 text-sm text-white/80">
                <StepBadge index={1} title="Brief rapide" body="Palette, senteurs, lieux et horaires." />
                <StepBadge index={2} title="Apercu en 48h" body="Planche couleurs, fleurs disponibles au Maroc, devis." />
                <StepBadge index={3} title="Installation" body="Equipe mobile Kenitra et Rabat, livraisons controlees temperature." />
              </div>
              <p className="text-sm text-white/80">
                Pour les projets ultra courts, merci d appeler directement le concierge Rabat {hotlineSecondary}.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  type = "text",
  as,
  rows,
  placeholder,
}: {
  id: string
  label: string
  type?: string
  as?: "textarea"
  rows?: number
  placeholder?: string
}) {
  const { prefersReducedMotion } = useMotion()
  const baseClasses =
    "w-full rounded-2xl border border-white/30 bg-white/90 px-4 py-3 text-sm text-foreground shadow-sm focus:border-[var(--brand-turquoise)] focus:outline-none"

  return (
    <motion.div className="space-y-2 text-sm text-muted-foreground" whileHover={prefersReducedMotion ? undefined : { y: -1 }}>
      <label htmlFor={id} className="font-semibold text-foreground">
        {label}
      </label>
      {as === "textarea" ? (
        <motion.textarea id={id} rows={rows} placeholder={placeholder} className={baseClasses} whileFocus={prefersReducedMotion ? undefined : { scale: 1.01 }} />
      ) : (
        <motion.input id={id} type={type} placeholder={placeholder} className={baseClasses} whileFocus={prefersReducedMotion ? undefined : { scale: 1.01 }} />
      )}
    </motion.div>
  )
}

function Badge({ children }: { children: ReactNode }) {
  const { prefersReducedMotion } = useMotion()

  return (
    <motion.span
      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/80 backdrop-blur"
      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.04 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      {children}
    </motion.span>
  )
}

function StepBadge({ index, title, body }: { index: number; title: string; body: string }) {
  const { prefersReducedMotion } = useMotion()

  return (
    <motion.div className="flex items-start gap-3" whileHover={prefersReducedMotion ? undefined : { x: 4 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
      <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-xs font-semibold text-[var(--brand-turquoise-soft)]">
        {String(index).padStart(2, "0")}
      </span>
      <div>
        <p className="font-semibold text-white">{title}</p>
        <p>{body}</p>
      </div>
    </motion.div>
  )
}
