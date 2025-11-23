"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { Flower2, Sparkles, Wand2 } from "lucide-react"
import { FloatingPetals } from "@/components/floating-petals"
import { ProductCard } from "@/components/product-card"

export type ProductClient = {
  id: string
  slug: string
  name: string
  description: string
  price: number
  currency: string
  category: string
  tags: string[]
  mainImage: string
  gallery?: string[]
  featured?: boolean
  deliveryWindow?: string
}

type Props = {
  products: ProductClient[]
}

export function ProductsClient({ products }: Props) {
  const [activeFilter, setActiveFilter] = useState<string>("All")

  const filters = useMemo(() => {
    const cats = Array.from(new Set(products.map((p) => p.category || "Autres")))
    return ["All", ...cats]
  }, [products])

  const filtered = useMemo(() => {
    const list = activeFilter === "All" ? products : products.filter((p) => p.category === activeFilter)
    return list.map((p) => ({
      id: p.slug,
      name: p.name,
      price: p.price,
      image: p.mainImage,
      category: p.category || "Bouquets",
      tagline: p.description,
      badge: p.featured ? "Signature" : undefined,
      tags: p.tags,
      rating: 4.9,
      reviews: 128,
    }))
  }, [activeFilter, products])

  return (
    <>
      <Showcase activeFilter={activeFilter} onFilterChange={setActiveFilter} filters={filters} products={filtered} />
      <Curation />
    </>
  )
}

function Showcase({
  activeFilter,
  onFilterChange,
  filters,
  products,
}: {
  activeFilter: string
  onFilterChange: (value: string) => void
  filters: string[]
  products: Array<{
    id: string
    name: string
    price: number
    image: string
    category: string
    tagline: string
    badge?: string
    tags: string[]
    rating: number
    reviews: number
  }>
}) {
  return (
    <section className="relative overflow-hidden py-16">
      <FloatingPetals />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,186,182,0.1),transparent_60%)]" />
      <div className="container relative mx-auto px-4">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.4em] text-[var(--brand-turquoise-deep)]">Catalogue Maroc</p>
            <h2 className="font-serif text-3xl text-foreground md:text-4xl">Compositions prêtes à installer.</h2>
            <p className="max-w-2xl text-muted-foreground">
              Filtrez par format pour bouquets, installations ou pièces éditoriales. Chaque fiche inclut rituel
              d hydratation et conciergerie pour Kenitra et Rabat.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => {
              const isActive = activeFilter === filter
              return (
                <button
                  key={filter}
                  onClick={() => onFilterChange(filter)}
                  className={`group relative overflow-hidden rounded-full border px-4 py-2 text-xs uppercase tracking-[0.35em] transition ${
                    isActive
                      ? "border-[var(--brand-turquoise)] bg-[var(--brand-turquoise)] text-[#041515] shadow-[0_12px_30px_rgba(0,186,182,0.35)]"
                      : "border-border text-muted-foreground hover:border-[var(--brand-turquoise)]"
                  }`}
                >
                  <span
                    className={`absolute inset-0 opacity-0 blur-xl transition duration-300 ${
                      isActive ? "opacity-60 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.5),transparent_60%)]" : ""
                    }`}
                  />
                  <span className="relative flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full transition ${
                        isActive ? "bg-[#041515]" : "bg-[var(--brand-turquoise)]/60 group-hover:bg-[var(--brand-turquoise)]"
                      }`}
                    />
                    {filter}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Curation() {
  const cards = [
    {
      title: "Soin & parfum",
      body: "Cartes senteurs, playlist et conseils d'installation pour vos adresses marocaines.",
      icon: <Flower2 className="h-5 w-5" />,
    },
    {
      title: "Rituel hydratation",
      body: "Bains minéraux, brumisateurs et notes de soin dans chaque livraison.",
      icon: <Sparkles className="h-5 w-5" />,
    },
    {
      title: "Prêt à poser",
      body: "Palette, lumières et staging pour vos évènements à Kenitra et Rabat.",
      icon: <Wand2 className="h-5 w-5" />,
    },
  ]

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#f6fff9] via-white to-background py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(0,186,182,0.12),transparent_60%)]" />
      <div className="container relative mx-auto px-4">
        <div className="flex flex-col gap-8 rounded-[36px] border border-[var(--brand-turquoise)]/20 bg-white/85 p-10 shadow-[0_28px_90px_rgba(5,25,21,0.16)] backdrop-blur">
          <div className="flex flex-col gap-3 text-center">
            <p className="text-xs uppercase tracking-[0.4em] text-[var(--brand-turquoise-deep)]">La Tulipe Turquoise</p>
            <h3 className="font-serif text-3xl text-foreground md:text-4xl">Chaque commande suit notre rituel marocain.</h3>
            <p className="text-muted-foreground md:text-lg">
              Bouquets ou installations, nous livrons le même soin: hydratation, parfums et plan conciergerie pour
              Kenitra et Rabat.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                className="rounded-[28px] border border-[var(--brand-turquoise)]/20 bg-[var(--brand-turquoise-smoke)]/70 p-6 shadow-[0_15px_40px_rgba(5,25,21,0.1)]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: index * 0.05, duration: 0.45 }}
              >
                <div className="flex items-center gap-3 text-[var(--brand-turquoise-deep)]">
                  <span className="rounded-full bg-white/80 p-2 shadow-inner">{card.icon}</span>
                  <p className="text-xs uppercase tracking-[0.32em]">{card.title}</p>
                </div>
                <p className="mt-3 text-sm text-foreground/80">{card.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
