"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { ProductCard, type ProductCardProps } from "@/components/product-card"

type CatalogProduct = ProductCardProps & {
  category: string
}

const PRODUCT_CATALOG: CatalogProduct[] = [
  {
    id: "1",
    name: "Midnight Eclipse",
    price: 215,
    image: "/dark-purple-flowers-arrangement-luxury.jpg",
    rating: 5,
    reviews: 234,
    badge: "Bestseller",
    category: "Signature",
    tagline: "Velvet orchids and plum roses under midnight light.",
    tags: ["Same-day", "Concierge"],
  },
  {
    id: "2",
    name: "Neon Pulse",
    price: 198,
    image: "/neon-cyan-bright-flowers-arrangement-modern.jpg",
    rating: 4.9,
    reviews: 189,
    badge: "New",
    category: "Editorial",
    tagline: "Cyan florals with mirrored stems and diffused glow.",
    tags: ["Limited", "Studio drop"],
  },
  {
    id: "3",
    name: "Ethereal Garden",
    price: 175,
    image: "/mixed-flowers-garden-arrangement-elegant.jpg",
    rating: 4.8,
    reviews: 156,
    category: "Seasonal",
    tagline: "Wild grasses, aromatic herbs, and weekly palette studies.",
    tags: ["Weekly", "Hydration ritual"],
  },
  {
    id: "4",
    name: "Romantic Dreams",
    price: 165,
    image: "/romantic-red-roses-bouquet-arrangement-elegant-pro.jpg",
    rating: 4.9,
    reviews: 201,
    badge: "Classic",
    category: "Signature",
    tagline: "Hand-dyed ribbons and perfumed greenery for dusk reveals.",
    tags: ["Same-day", "Concierge"],
  },
  {
    id: "5",
    name: "Cyber Turquoise",
    price: 240,
    image: "/neon-cyan-bright-flowers-arrangement-modern.jpg",
    rating: 4.9,
    reviews: 178,
    badge: "Limited",
    category: "Limited",
    tagline: "Chromed vessels wired with kinetic blooms and sound.",
    tags: ["Install-ready"],
  },
  {
    id: "6",
    name: "Velvet Whisper",
    price: 189,
    image: "/dark-purple-flowers-arrangement-luxury.jpg",
    rating: 4.7,
    reviews: 143,
    category: "Signature",
    tagline: "Smoked glass and velvet petals curated for lounges.",
    tags: ["Evening", "Concierge"],
  },
  {
    id: "7",
    name: "Aurora Blaze",
    price: 225,
    image: "/mixed-flowers-garden-arrangement-elegant.jpg",
    rating: 5,
    reviews: 267,
    badge: "Drop soon",
    category: "Seasonal",
    tagline: "Sea-glass stems and lifted eucalyptus clouds.",
    tags: ["Pre-order"],
  },
  {
    id: "8",
    name: "Void Eternal",
    price: 260,
    image: "/dark-purple-flowers-arrangement-luxury.jpg",
    rating: 4.9,
    reviews: 198,
    badge: "Exclusive",
    category: "Editorial",
    tagline: "Architectural orchids floating above brushed brass.",
    tags: ["On-site styling"],
  },
]

const FILTERS = ["All", "Signature", "Seasonal", "Editorial", "Limited"]

export function ProductsGrid() {
  const [activeFilter, setActiveFilter] = useState<string>("All")

  const filteredProducts = useMemo(() => {
    if (activeFilter === "All") return PRODUCT_CATALOG
    return PRODUCT_CATALOG.filter((product) => product.category === activeFilter)
  }, [activeFilter])

  return (
    <motion.section
      className="space-y-12"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <motion.div className="space-y-4" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-muted-foreground">Collection</p>
            <h2 className="text-3xl font-semibold text-foreground md:text-4xl">Shop the atelier library</h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            All arrangements include hydration rituals, scent dossiers, and concierge delivery coordination.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter
            return (
              <motion.button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-5 py-2 text-sm transition ${
                  isActive
                    ? "border-foreground bg-foreground text-background"
                    : "border-border/60 text-muted-foreground hover:border-foreground/60 hover:text-foreground"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
              >
                {filter}
              </motion.button>
            )
          })}
        </div>
      </motion.div>

      <motion.div
        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </motion.div>
    </motion.section>
  )
}
