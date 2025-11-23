"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useState } from "react"
import { useMotion } from "@/components/motion-provider"
import { MediaLightbox } from "@/components/media-lightbox"
import { listCollections } from "@/lib/collections"

export type CollectionClient = Awaited<ReturnType<typeof listCollections>>[number]

export function CollectionsGrid({ collections }: { collections: CollectionClient[] }) {
  const { prefersReducedMotion } = useMotion()
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)

  return (
    <motion.section
      className="container mx-auto px-4 py-12 md:py-16"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-[var(--brand-turquoise-deep)]">Collections Maroc</p>
          <h2 className="text-3xl font-semibold text-foreground md:text-4xl">Packs et capsules prêtes à offrir.</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Editions limitées ou capsules hebdomadaires livrées sur Kenitra et Rabat, avec rituels d&apos;hydratation et capsule parfum.
          </p>
        </div>
        <Link href="/products" className="text-xs uppercase tracking-[0.35em] text-[var(--brand-turquoise-deep)] underline underline-offset-4">
          <motion.span
            whileHover={prefersReducedMotion ? undefined : { x: 6 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="inline-block"
          >
            Voir tous les bouquets
          </motion.span>
        </Link>
      </div>

      {collections.length === 0 && (
        <div className="rounded-3xl border border-border/70 bg-background/70 p-8 text-center text-sm text-muted-foreground">
          <p className="text-base font-semibold text-foreground">Aucune collection trouvée</p>
          <p className="mt-2 text-muted-foreground">Ajoutez des collections via l&apos;admin, puis rafraîchissez cette page.</p>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        {collections.map((collection, index) => (
          <motion.article
            key={collection.slug || collection.id}
            className="group overflow-hidden rounded-[28px] border border-white/15 bg-[var(--brand-turquoise-smoke)]/65 shadow-[0_20px_60px_rgba(5,25,21,0.14)] cursor-zoom-in"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={prefersReducedMotion ? undefined : { y: -10, scale: 1.01 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: index * 0.05 }}
            onClick={() =>
              setLightbox({
                src: collection.banner_image_url ?? "/luxury-flower-bouquet-arrangement.jpg",
                alt: collection.name,
              })
            }
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                setLightbox({
                  src: collection.banner_image_url ?? "/luxury-flower-bouquet-arrangement.jpg",
                  alt: collection.name,
                })
              }
            }}
          >
            <div className="group relative h-48 w-full overflow-hidden text-left">
              <img
                src={collection.banner_image_url ?? "/luxury-flower-bouquet-arrangement.jpg"}
                alt={collection.name}
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              <div className="absolute left-4 top-4 flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.32em] text-white">
                <span>{collection.featured ? "Signature" : "Capsule"}</span>
                {collection.tags.slice(0, 1).map((tag) => (
                  <span key={tag} className="rounded-full border border-white/40 bg-white/10 px-2 py-1">
                    {tag}
                  </span>
                ))}
              </div>
              {collection.price_from ? (
                <div className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs text-white">
                  Dès {collection.price_from} MAD
                </div>
              ) : null}
              <motion.span
                className="pointer-events-none absolute inset-0 opacity-0"
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 1, background: "radial-gradient(circle at 50% 50%, rgba(159,247,239,0.28), rgba(0,0,0,0.4))" }
                }
              />
            </div>
            <div className="space-y-3 p-6">
              <h3 className="text-xl font-semibold text-foreground">{collection.name}</h3>
              <p className="text-sm text-muted-foreground line-clamp-3">{collection.description}</p>
              {collection.highlights.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {collection.highlights.slice(0, 3).map((h) => (
                    <motion.span
                      key={h}
                      className="rounded-full border border-[var(--brand-turquoise)]/25 bg-white/70 px-3 py-1 text-[0.7rem] uppercase tracking-[0.25em] text-[var(--brand-turquoise-deep)]"
                      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.05 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                    >
                      {h}
                    </motion.span>
                  ))}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <MediaLightbox open={Boolean(lightbox)} src={lightbox?.src || ""} alt={lightbox?.alt || ""} onClose={() => setLightbox(null)} />
    </motion.section>
  )
}
