"use client"

import { motion } from "framer-motion"
import { useMotion } from "@/components/motion-provider"
import { ProductCard } from "@/components/product-card"

type CollectionStory = {
  id: number
  name: string
  tagline: string
  synopsis: string
  heroImage: string
  notes: string[]
  price: number
  badge?: string
  rating: number
  reviews: number
}

const COLLECTION_STORIES: CollectionStory[] = [
  {
    id: 1,
    name: "Romantic Roses",
    tagline: "Evening Gala",
    synopsis: "Crimson roses with vanilla orchids, hand-dyed ribbons, and perfumed greenery.",
    heroImage: "/romantic-red-roses-bouquet-arrangement-elegant-pro.jpg",
    notes: ["Preserved petals", "Smoked-glass urn"],
    price: 195,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 214,
  },
  {
    id: 2,
    name: "Seasonal Blooms",
    tagline: "Atelier Edit",
    synopsis: "Wild grasses, aromatic herbs, and rare stems that shift with the weekly palette.",
    heroImage: "/seasonal-mixed-flowers-bouquet-arrangement-profess.jpg",
    notes: ["Hydration ritual", "Choice of vessel"],
    price: 225,
    badge: "Studio drop",
    rating: 4.8,
    reviews: 178,
  },
  {
    id: 3,
    name: "Luxury Premium",
    tagline: "Editorial Suite",
    synopsis: "Architectural orchids and brass armatures with concierge styling.",
    heroImage: "/luxury-premium-exotic-flowers-arrangement-professi.jpg",
    notes: ["72-hour concierge", "Custom vessel"],
    price: 260,
    badge: "Limited",
    rating: 5,
    reviews: 198,
  },
]

export function FeaturedCollections() {
  const { prefersReducedMotion } = useMotion()

  return (
    <section className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,186,182,0.15),transparent_60%),linear-gradient(180deg,#f4fffe,rgba(4,31,34,0.08))]" />
        <motion.div
          className="absolute -left-16 top-4 h-80 w-80 rounded-full bg-[var(--brand-turquoise-soft)]/45 blur-[220px]"
          animate={
            prefersReducedMotion ? { opacity: 0.3 } : { opacity: [0.25, 0.55, 0.25], scale: [0.9, 1.05, 0.9] }
          }
          transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY }}
        />
        <motion.div
          className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[var(--brand-turquoise)]/25 blur-[210px]"
          animate={prefersReducedMotion ? { opacity: 0.25 } : { opacity: [0.2, 0.4, 0.2], y: [0, -25, 0] }}
          transition={{ duration: 22, repeat: Number.POSITIVE_INFINITY }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.6),transparent_45%)]" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-[var(--brand-turquoise-deep)]">House signatures</p>
          <h2 className="mt-3 font-serif text-4xl text-foreground md:text-5xl">Collections steeped in turquoise light.</h2>
          <p className="mt-4 text-base text-muted-foreground">
            Each product pairs couture vessels, hydration rituals, and scent stories. Tap a capsule to shop it instantly.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {COLLECTION_STORIES.map((story) => (
            <ProductCard
              key={story.id}
              id={`featured-${story.id}`}
              name={story.name}
              price={story.price}
              image={story.heroImage}
              category={story.tagline}
              tagline={story.synopsis}
              badge={story.badge}
              tags={story.notes}
              rating={story.rating}
              reviews={story.reviews}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
