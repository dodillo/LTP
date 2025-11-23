"use client"

import { useState } from "react"
import { motion, easeOut } from "framer-motion"
import { Star } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { useToast } from "@/components/ui/use-toast"

interface ProductDetailsProps {
  id: string
  name: string
  price: number
  rating: number
  reviews: number
  description: string
  inStock: boolean
  deliveryDate?: string
  image?: string | null
}

export function ProductDetails({
  id,
  name,
  price,
  rating,
  reviews,
  description,
  inStock,
  deliveryDate,
  image,
}: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()
  const { toast } = useToast()

  const priceLabel = Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD", maximumFractionDigits: 0 }).format(price)

  const handleAddToCart = () => {
    if (!inStock) return

    addItem({
      id,
      name,
      price,
      quantity,
      image,
    })

    toast({
      title: "Ajoute au panier",
      description: `${name} x ${quantity}`,
    })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: easeOut },
    },
  }

  return (
    <motion.div className="space-y-8" variants={containerVariants} initial="hidden" animate="visible">
      <motion.div variants={itemVariants}>
        <motion.h1
          className="mb-6 text-4xl font-semibold leading-tight text-foreground md:text-5xl"
          whileHover={{ textShadow: "0 0 22px rgba(0,186,182,0.45)" }}
        >
          {name}
        </motion.h1>

        <div className="flex items-center gap-4">
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, index) => (
              <motion.span key={index} whileHover={{ scale: 1.2, rotate: 10 }}>
                <Star className={`h-5 w-5 ${index < Math.round(rating) ? "text-[var(--brand-turquoise)]" : "text-muted-foreground/50"}`} />
              </motion.span>
            ))}
          </div>
          <span className="font-light text-muted-foreground">
            {rating.toFixed(1)} <span className="text-muted-foreground/70">({reviews} avis)</span>
          </span>
        </div>
      </motion.div>

      <motion.div className="flex items-center gap-6" variants={itemVariants}>
        <div className="bg-[radial-gradient(circle_at_20%_30%,rgba(0,186,182,0.6),transparent_45%),linear-gradient(130deg,var(--brand-turquoise),var(--brand-turquoise-deep))] bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
          {priceLabel}
        </div>
        <motion.div
          className={`rounded-lg px-6 py-2 text-sm font-bold ${
            inStock
              ? "border border-[var(--brand-turquoise)]/40 bg-[var(--brand-turquoise-smoke)]/60 text-[var(--brand-turquoise-deep)]"
              : "border border-red-500/40 bg-red-500/20 text-red-500"
          }`}
          animate={{
            boxShadow: inStock
              ? [
                  "0 0 0 rgba(0,186,182,0.25)",
                  "0 0 18px rgba(0,186,182,0.6)",
                  "0 0 0 rgba(0,186,182,0.25)",
                ]
              : "none",
          }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          {inStock ? "Disponible" : "Rupture"}
        </motion.div>
      </motion.div>

      <motion.p className="text-base leading-relaxed text-muted-foreground" variants={itemVariants}>
        {description}
      </motion.p>

      <motion.div className="space-y-4" variants={itemVariants}>
        <div className="flex items-center gap-6">
          <span className="text-sm font-bold uppercase tracking-wider text-foreground">Quantite</span>
          <div className="flex items-center gap-3 rounded-lg border border-border bg-background/70 p-3">
            <motion.button
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              className="flex h-8 w-8 items-center justify-center rounded-full text-foreground transition-colors hover:bg-[var(--brand-turquoise-smoke)]"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.85 }}
              aria-label="Decrease quantity"
            >
              -
            </motion.button>
            <motion.span
              key={quantity}
              className="min-w-[60px] px-6 py-2 text-center font-bold text-foreground"
              animate={{ scale: [0.8, 1] }}
              transition={{ duration: 0.2 }}
            >
              {quantity}
            </motion.span>
            <motion.button
              onClick={() => setQuantity((current) => Math.min(99, current + 1))}
              className="flex h-8 w-8 items-center justify-center rounded-full text-foreground transition-colors hover:bg-[var(--brand-turquoise-smoke)]"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.85 }}
              aria-label="Increase quantity"
            >
              +
            </motion.button>
          </div>
        </div>

        <motion.button
          onClick={handleAddToCart}
          disabled={!inStock}
          className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[radial-gradient(circle_at_12%_20%,rgba(255,255,255,0.35),transparent_45%),linear-gradient(130deg,var(--brand-turquoise),var(--brand-turquoise-deep))] py-4 text-sm font-semibold uppercase tracking-[0.28em] text-white shadow-[0_18px_38px_rgba(0,186,182,0.32)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          whileTap={{ scale: 0.97 }}
        >
          Ajouter au panier
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 3h2l.4 2M7 13h9l3.38-6H6.21" />
            <circle cx="9" cy="19" r="1.5" />
            <circle cx="17" cy="19" r="1.5" />
          </svg>
        </motion.button>
      </motion.div>

      {deliveryDate && (
        <motion.div
          className="rounded-xl border border-[var(--brand-turquoise)]/30 bg-gradient-to-r from-[var(--brand-turquoise-smoke)]/70 to-white/60 p-6 backdrop-blur-sm"
          variants={itemVariants}
        >
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[var(--brand-turquoise)] to-[var(--brand-turquoise-deep)] text-white">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="mb-1 font-semibold text-foreground">Livraison offerte Kenitra et Rabat</p>
              <p className="text-sm text-muted-foreground">Delai estime: {deliveryDate}</p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
