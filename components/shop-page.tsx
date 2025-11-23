"use client"

import type React from "react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import { useMotion } from "@/components/motion-provider"
import { useCart } from "@/hooks/use-cart"
import type { CollectionRecord } from "@/lib/collections"
import { PageTransition } from "@/components/page-transition"
import { MediaLightbox } from "@/components/media-lightbox"

type ShopProps = {
  heroKicker?: string
  heroTitle?: string
  heroSubtitle?: string
  heroHighlights?: string[]
  collections: Array<
    Pick<CollectionRecord, "slug" | "name" | "description" | "price_from" | "banner_image_url" | "highlights" | "tags">
  >
}

const defaultHighlights = [
  "Concierge delivery Kenitra et Rabat",
  "Rituel hydratation inclus",
  "Capsule parfum + playlist",
]

export function ShopPage({
  heroKicker = "La Tulipe Turquoise shop",
  heroTitle = "Packs floraux prêts pour votre lieu",
  heroSubtitle = "Chaque pack inclut palette, vase, capsule parfum, rituel hydratation et conciergerie pour Kenitra et Rabat.",
  heroHighlights = defaultHighlights,
  collections,
}: ShopProps) {
  const { prefersReducedMotion } = useMotion()
  return (
    <PageTransition>
      <main className="min-h-screen bg-background pb-24 pt-28 md:pt-32">
        <HeroSection
          kicker={heroKicker}
          title={heroTitle}
          subtitle={heroSubtitle}
          highlights={heroHighlights}
          prefersReducedMotion={prefersReducedMotion}
        />
        <CuratedSection collections={collections} />
        <PerksSection />
      </main>
    </PageTransition>
  )
}

function HeroSection({
  kicker,
  title,
  subtitle,
  highlights,
  prefersReducedMotion,
}: {
  kicker: string
  title: string
  subtitle: string
  highlights: string[]
  prefersReducedMotion: boolean
}) {
  const fadeUp = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
  }

  return (
    <motion.section
      className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#021518] via-[#053034] to-background py-20 text-white"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                opacity: [0.9, 1, 0.9],
              }
        }
        transition={{ duration: 12, repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(0,186,182,0.18),transparent_55%),radial-gradient(circle_at_80%_20%,rgba(159,247,239,0.2),transparent_55%)]"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  scale: [1, 1.04, 1],
                  rotate: [0, 1.5, 0],
                }
          }
          transition={{ duration: 18, repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      </motion.div>
      <motion.div className="container relative mx-auto flex flex-col gap-6 px-4 text-center" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}>
        <motion.span variants={fadeUp} className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-[0.65rem] uppercase tracking-[0.4em] text-white/70">
          {kicker}
        </motion.span>
        <motion.h1 variants={fadeUp} className="text-4xl font-semibold md:text-5xl">
          {title}
        </motion.h1>
        <motion.p variants={fadeUp} className="mx-auto max-w-2xl text-base text-white/70 md:text-lg">
          {subtitle}
        </motion.p>
        <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-3" animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }} transition={{ duration: 8, repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }}>
          {highlights.map((highlight) => (
            <motion.span
              key={highlight}
              className="rounded-full border border-white/25 bg-white/5 px-4 py-1 text-[0.65rem] uppercase tracking-[0.35em] text-white/80"
              variants={fadeUp}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              {highlight}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

function CuratedSection({ collections }: { collections: ShopProps["collections"] }) {
  const { addItem } = useCart()
  const [flights, setFlights] = useState<
    Array<{ id: number; startX: number; startY: number; endX: number; endY: number }>
  >([])
  const [portalReady, setPortalReady] = useState(false)
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)
  const { prefersReducedMotion } = useMotion()

  useEffect(() => {
    if (typeof document !== "undefined") setPortalReady(true)
  }, [])

  const handleAdd = (
    collection: ShopProps["collections"][number],
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    addItem({
      id: collection.slug ?? collection.name,
      name: collection.name,
      price: collection.price_from ?? 0,
      quantity: 1,
      image: collection.banner_image_url ?? "/luxury-flower-bouquet-arrangement.jpg",
    })

    const cartTarget = typeof document !== "undefined" ? document.getElementById("cart-target") : null
    if (!cartTarget) return
    const start = event.currentTarget.getBoundingClientRect()
    const end = cartTarget.getBoundingClientRect()
    const stamp = Date.now()
    setFlights((prev) => [
      ...prev,
      {
        id: stamp,
        startX: start.left + start.width / 2,
        startY: start.top + start.height / 2,
        endX: end.left + end.width / 2,
        endY: end.top + end.height / 2,
      },
    ])
  }

  return (
    <section className="container relative mx-auto mt-16 px-4">
      <div className="rounded-[48px] border border-white/15 bg-[radial-gradient(circle_at_top,rgba(0,186,182,0.08),rgba(255,255,255,0.95))] p-10 shadow-[0_30px_100px_rgba(5,25,21,0.22)]">
        <SectionHeading
          eyebrow="Pack library"
          title="Selection de mondes floraux"
          description="Chaque pack inclut palette, capsule parfum, rituel d hydratation, notes lumiere et conciergerie."
        />

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection, index) => (
            <motion.article
              key={collection.slug}
              className="flex h-full flex-col overflow-hidden rounded-[36px] border border-white/15 bg-white/70 shadow-[0_25px_70px_rgba(5,25,21,0.18)]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={prefersReducedMotion ? undefined : { y: -10, scale: 1.01 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              
<button
type="button"
className="group relative h-52 w-full overflow-hidden text-left"
onClick={() =>
  setLightbox({
    src: collection.banner_image_url ?? "/luxury-flower-bouquet-arrangement.jpg",
    alt: collection.name,
  })
}
>
  <img
    src={collection.banner_image_url ?? "/luxury-flower-bouquet-arrangement.jpg"}
    alt={collection.name}
    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
    loading="lazy"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
  <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-[rgba(0,186,182,0.25)] px-3 py-1 text-xs uppercase tracking-[0.35em] text-white">
    Pack
  </span>
  {collection.price_from ? (
    <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs text-white">
      D?s {collection.price_from} MAD
    </span>
  ) : null}
  <motion.span
    className="pointer-events-none absolute inset-0 opacity-0"
    whileHover={
      prefersReducedMotion
        ? undefined
        : { opacity: 1, background: "radial-gradient(circle at 50% 50%, rgba(159,247,239,0.28), rgba(0,0,0,0.4))" }
    }
  />
</button>

              <div className="flex flex-1 flex-col gap-4 p-6">
                <div className="space-y-2">
                  <h3 className="text-2xl font-semibold text-foreground">{collection.name}</h3>
                  <p className="text-sm text-muted-foreground">{collection.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.35em] text-muted-foreground">
                  {(collection.highlights ?? []).slice(0, 3).map((item) => (
                    <motion.span
                      key={item}
                      className="flex items-center gap-2 rounded-full border border-[var(--brand-turquoise)]/20 bg-[var(--brand-turquoise-smoke)] px-3 py-1"
                      whileHover={prefersReducedMotion ? undefined : { scale: 1.06, y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between gap-2">
                  <motion.button
                    onClick={(e) => handleAdd(collection, e)}
                    className="flex-1 rounded-full border border-[var(--brand-turquoise)] bg-[var(--brand-turquoise)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#041515] shadow-[0_18px_38px_rgba(0,186,182,0.28)] transition hover:brightness-110"
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  >
                    Ajouter au panier
                  </motion.button>
                  <Link
                    href={`/collections/${collection.slug}`}
                    className="rounded-full border border-[var(--brand-turquoise)]/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--brand-turquoise-deep)] transition hover:border-[var(--brand-turquoise)]"
                  >
                    <motion.span whileHover={prefersReducedMotion ? undefined : { x: 4 }} whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }} className="block">
                      Détails
                    </motion.span>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {portalReady &&
        createPortal(
          <div className="pointer-events-none fixed inset-0 z-[9999]">
            <AnimatePresence>
              {flights.map((flight) => (
                <div key={flight.id} className="absolute" style={{ left: flight.startX, top: flight.startY }}>
                  <motion.span
                    className="absolute h-8 w-8 rounded-full bg-[radial-gradient(circle,rgba(0,186,182,0.95),rgba(0,186,182,0.2))] shadow-[0_0_25px_rgba(0,186,182,0.55)]"
                    initial={{ x: "-50%", y: "-50%", scale: 0.6, opacity: 1 }}
                    animate={{
                      x: flight.endX - flight.startX,
                      y: flight.endY - flight.startY - 24,
                      scale: [0.6, 1.05, 0.4],
                      opacity: [1, 0.85, 0],
                    }}
                    transition={{ duration: 0.95, ease: "easeInOut" }}
                  />
                  <motion.span
                    className="absolute h-10 w-10 rounded-full bg-[radial-gradient(circle,rgba(0,186,182,0.45),rgba(0,186,182,0))]"
                    initial={{ x: "-50%", y: "-50%", scale: 0.5, opacity: 0.6 }}
                    animate={{
                      x: flight.endX - flight.startX,
                      y: flight.endY - flight.startY - 16,
                      scale: [0.5, 1.3],
                      opacity: [0.6, 0],
                    }}
                    transition={{ duration: 0.95, ease: "easeInOut" }}
                    onAnimationComplete={() => setFlights((prev) => prev.filter((f) => f.id !== flight.id))}
                  />
                </div>
              ))}
            </AnimatePresence>
          </div>,
          document.body
        )}

      <MediaLightbox open={Boolean(lightbox)} src={lightbox?.src || ""} alt={lightbox?.alt || ""} onClose={() => setLightbox(null)} />
    </section>
  )
}

function PerksSection() {
  const conciergePerks = [
    {
      title: "Hydratation 72h",
      body: "Bains mineraux, brumisateurs et cartes de soin dans chaque caisse.",
    },
    { title: "Pret a scenographier", body: "Cartes palette, profils parfum et notes lumiere accompagnent la livraison." },
    {
      title: "Capsules hebdo",
      body: "Capsules saisonnieres avec playlist, huiles parfum et vases sur mesure.",
    },
  ]
  const { prefersReducedMotion } = useMotion()

  return (
    <section className="container mx-auto mt-16 px-4">
      <div className="rounded-[40px] border border-white/15 bg-gradient-to-br from-[#fdfdfb] via-white to-[#ecfffd] p-10 shadow-[0_25px_80px_rgba(5,25,21,0.18)]">
        <div className="flex flex-col gap-3 text-center">
          <p className="text-xs uppercase tracking-[0.45em] text-[var(--brand-turquoise-deep)]">Concierge dossier</p>
          <h2 className="text-3xl font-semibold text-foreground md:text-4xl">Chaque pack suit notre rituel</h2>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground">
            Outils, parfums et notes prepares a l atelier pour que l installation soit fluide.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {conciergePerks.map((perk, index) => (
            <motion.div
              key={perk.title}
              className="rounded-[28px] border border-[var(--brand-turquoise)]/20 bg-[var(--brand-turquoise-smoke)]/60 p-6 text-center shadow-[0_15px_35px_rgba(0,0,0,0.08)]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <span className="text-xs uppercase tracking-[0.35em] text-[var(--brand-turquoise-deep)]">{`0${index + 1}`}</span>
              <h3 className="mt-3 text-lg font-semibold text-foreground">{perk.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{perk.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="flex flex-col gap-5">
      <p className="text-xs uppercase tracking-[0.45em] text-[var(--brand-turquoise-deep)]">{eyebrow}</p>
      <h2 className="text-3xl font-semibold text-foreground md:text-4xl">{title}</h2>
      {description ? <p className="text-muted-foreground md:text-lg">{description}</p> : null}
    </div>
  )
}
