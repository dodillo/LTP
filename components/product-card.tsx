"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"
import { useToast } from "@/components/ui/use-toast"
import { MediaLightbox } from "@/components/media-lightbox"

export type ProductCardProps = {
  id: string
  name: string
  price: number
  image: string
  category: string
  tagline: string
  badge?: string
  tags?: string[]
  rating: number
  reviews: number
}

export function ProductCard({
  id,
  name,
  price,
  image,
  category,
  tagline,
  badge,
  tags = [],
  rating,
  reviews,
}: ProductCardProps) {
  const { addItem } = useCart()
  const { toast } = useToast()
  const [burstKey, setBurstKey] = useState<number | null>(null)
  const [ringKey, setRingKey] = useState<number | null>(null)
  const [flights, setFlights] = useState<
    Array<{ id: number; startX: number; startY: number; endX: number; endY: number }>
  >([])
  const [portalReady, setPortalReady] = useState(false)
  const addButtonRef = useRef<HTMLButtonElement | null>(null)
  const petals = useMemo(
    () =>
      Array.from({ length: 12 }).map((_, index) => ({
        id: index,
        rotate: index * 30,
        delay: index * 0.02,
      })),
    []
  )
  const [addedFlash, setAddedFlash] = useState(false)
  const [showLightbox, setShowLightbox] = useState(false)

  useEffect(() => {
    if (typeof document !== "undefined") {
      setPortalReady(true)
    }
  }, [])

  const handleAddToCart = () => {
    addItem({
      id,
      name,
      price,
      quantity: 1,
      image,
    })
    toast({
      title: "Ajoute au panier",
      description: `${name} est ajoute au panier.`,
      duration: 2000,
    })
    const stamp = Date.now()
    setBurstKey(stamp)
    setTimeout(() => setBurstKey((s) => (s === stamp ? null : s)), 900)
    setRingKey(stamp)
    setTimeout(() => setRingKey((s) => (s === stamp ? null : s)), 800)
    setAddedFlash(true)
    setTimeout(() => setAddedFlash(false), 1400)

    const cartTarget = typeof document !== "undefined" ? document.getElementById("cart-target") : null
    if (addButtonRef.current && cartTarget) {
      const start = addButtonRef.current.getBoundingClientRect()
      const end = cartTarget.getBoundingClientRect()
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
  }

  const priceLabel = Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD", maximumFractionDigits: 0 }).format(price)

  return (
    <motion.article
      className="brand-card flex h-full flex-col overflow-hidden rounded-[2.5rem] border border-white/15 bg-[radial-gradient(circle_at_top,rgba(0,186,182,0.08),rgba(255,255,255,0.9))] shadow-[0_30px_80px_rgba(5,25,21,0.18)] transition hover:shadow-[0_40px_110px_rgba(5,25,21,0.25)]"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4 }}
    >
      <button
        type="button"
        className="group relative h-56 w-full overflow-hidden text-left"
        onClick={() => setShowLightbox(true)}
      >
        <Image src={image} alt={name} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width:768px) 100vw, 360px" unoptimized />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
        <div className="absolute left-5 right-5 top-5 flex items-center justify-between text-[0.6rem] uppercase tracking-[0.35em] text-white">
          <span>{category}</span>
          {badge && (
            <span className="rounded-full border border-white/40 bg-[rgba(0,186,182,0.3)] px-3 py-1 text-white shadow-[0_8px_20px_rgba(0,0,0,0.2)]">
              {badge}
            </span>
          )}
        </div>
        <motion.span
          className="pointer-events-none absolute inset-0 opacity-0"
          whileHover={{ opacity: 1, background: "radial-gradient(circle at 50% 50%, rgba(159,247,239,0.28), rgba(0,0,0,0.35))" }}
        />
      </button>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold text-foreground">{name}</h3>
          <p className="text-sm text-muted-foreground">{tagline}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="rounded-full border border-[var(--brand-turquoise)]/20 bg-[var(--brand-turquoise-smoke)] px-3 py-1 text-xs text-[var(--brand-turquoise-deep)]">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="text-2xl font-semibold text-[var(--brand-ink)]">{priceLabel}</div>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Star className="h-4 w-4 text-[var(--brand-turquoise)]" fill="currentColor" />
            <span>{rating.toFixed(1)}</span>
            <span className="text-xs text-muted-foreground">({reviews})</span>
          </div>
        </div>

        <div className="relative flex items-center gap-3 pt-2">
          <Button
            ref={addButtonRef}
            className="relative flex-1 overflow-hidden rounded-full bg-[#00bab6] text-[#041515] font-bold uppercase tracking-[0.1em] shadow-[0_18px_38px_rgba(0,186,182,0.32)] hover:brightness-110"
            style={{ backgroundColor: "#00bab6", color: "#041515" }}
            onClick={handleAddToCart}
          >
            Ajouter
            <AnimatePresence>
              {ringKey && (
                <motion.span
                  key={ringKey}
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.35),rgba(0,186,182,0))]"
                  initial={{ scale: 0.6, opacity: 0.9 }}
                  animate={{ scale: 1.35, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              )}
            </AnimatePresence>
          </Button>
          <Button
            asChild
            variant="outline"
            className="rounded-full border-[#00bab6] bg-white px-4 font-bold uppercase tracking-[0.1em] text-[#041515] shadow-[0_12px_28px_rgba(0,186,182,0.2)] hover:bg-[var(--brand-turquoise-smoke)]"
            style={{ color: "#041515", borderColor: "#00bab6" }}
          >
            <Link href={`/product/${id}`}>Details</Link>
          </Button>

          <AnimatePresence>
            {addedFlash && (
              <motion.span
                key="flash"
                className="absolute -left-3 -top-3 rounded-full border border-[var(--brand-turquoise)] bg-white px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[var(--brand-ink)] shadow-[0_12px_28px_rgba(0,186,182,0.2)]"
                initial={{ opacity: 0, y: -8, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.9 }}
                transition={{ duration: 0.25 }}
              >
                Added
              </motion.span>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {burstKey && (
              <motion.div
                key={burstKey}
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 1, scale: 0.9 }}
                animate={{ opacity: 0, scale: 1.08 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: "easeOut" }}
              >
                {petals.map((petal) => (
                  <motion.span
                    key={petal.id}
                    className="absolute left-1/2 top-1/2 h-3 w-10 rounded-full bg-[radial-gradient(circle,rgba(0,186,182,0.95),rgba(0,186,182,0.35))] shadow-[0_0_18px_rgba(0,186,182,0.45)]"
                    style={{ rotate: petal.rotate }}
                    initial={{ scale: 0, x: "-50%", y: "-50%", opacity: 0.95 }}
                    animate={{
                      scale: [0.4, 1, 0.6],
                      x: ["-50%", `calc(-50% + ${Math.cos((petal.rotate * Math.PI) / 180) * 32}px)`],
                      y: ["-50%", `calc(-50% + ${Math.sin((petal.rotate * Math.PI) / 180) * 32}px)`],
                      opacity: [0.95, 0.6, 0],
                    }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.65, ease: "easeOut", delay: petal.delay }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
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
                      scale: [0.6, 1.1, 0.5],
                      opacity: [1, 0.9, 0],
                    }}
                    transition={{ duration: 0.95, ease: "easeInOut" }}
                  />
                  <motion.span
                    className="absolute h-10 w-10 rounded-full bg-[radial-gradient(circle,rgba(0,186,182,0.45),rgba(0,186,182,0))]"
                    initial={{ x: "-50%", y: "-50%", scale: 0.4, opacity: 0.6 }}
                    animate={{
                      x: flight.endX - flight.startX,
                      y: flight.endY - flight.startY - 16,
                      scale: [0.4, 1.3],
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

      <MediaLightbox open={showLightbox} src={image} alt={name} onClose={() => setShowLightbox(false)} />
    </motion.article>
  )
}
