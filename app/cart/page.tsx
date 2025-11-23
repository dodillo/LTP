"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { PageTransition } from "@/components/page-transition"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useCart } from "@/hooks/use-cart"

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, ready } = useCart()
  const cartIsEmpty = ready && items.length === 0
  const subtotal = ready ? total() : 0
  const tax = subtotal * 0.07
  const formatPrice = (value: number) =>
    Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD", maximumFractionDigits: 0 }).format(value)

  return (
    <PageTransition>
      <main className="min-h-screen bg-background pt-28 md:pt-32">
        <div className="container mx-auto px-4 py-12">
          <motion.h1 className="mb-12 text-4xl font-bold text-foreground" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            Panier La Tulipe Turquoise
          </motion.h1>

          {!ready ? (
            <div className="rounded-2xl border border-border/60 p-12 text-center text-muted-foreground">Chargement de votre panier...</div>
          ) : cartIsEmpty ? (
            <motion.div className="py-20 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p className="mb-2 text-lg text-muted-foreground">Votre panier est vide.</p>
              <p className="mb-6 text-sm text-muted-foreground">Ajoutez une creation depuis nos pages Produits ou Boutique.</p>
              <Button asChild className="bg-[var(--brand-turquoise)] text-[#041515] hover:brightness-110">
                <Link href="/products">Voir nos bouquets</Link>
              </Button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="space-y-4 lg:col-span-2">
                {items.map((item, index) => (
                  <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                    <Card className="flex gap-6 rounded-[28px] border border-white/15 bg-[var(--brand-turquoise-smoke)]/60 p-6 shadow-[0_18px_55px_rgba(5,25,21,0.12)]">
                      <div className="relative h-32 w-32 flex-shrink-0 overflow-hidden rounded-lg">
                        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill sizes="128px" className="object-cover" unoptimized />
                      </div>
                      <div className="flex-1">
                        <h3 className="mb-2 text-lg font-semibold text-foreground">{item.name}</h3>
                        <p className="mb-4 font-semibold text-[var(--brand-turquoise-deep)]">{formatPrice(item.price)}</p>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center overflow-hidden rounded-lg border border-border">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="px-4 py-2 transition-colors hover:bg-secondary"
                              aria-label={`Diminuer la quantite de ${item.name}`}
                            >
                              -
                            </button>
                            <span className="px-6 py-2 text-sm font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="px-4 py-2 transition-colors hover:bg-secondary"
                              aria-label={`Augmenter la quantite de ${item.name}`}
                            >
                              +
                            </button>
                          </div>
                          <motion.button
                            onClick={() => removeItem(item.id)}
                            className="ml-auto rounded-full border border-border px-4 py-2 text-muted-foreground transition-colors hover:border-[var(--brand-turquoise)] hover:text-foreground"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Retirer
                          </motion.button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                <Card className="sticky top-6 space-y-4 rounded-[28px] border border-white/15 bg-background/80 p-6 shadow-[0_18px_55px_rgba(5,25,21,0.12)]">
                  <h2 className="text-xl font-bold text-foreground">Recapitulatif</h2>

                  <div className="space-y-3 border-b border-border pb-4 text-sm">
                    <SummaryRow label="Sous-total" value={formatPrice(subtotal)} />
                    <SummaryRow label="Livraison Kenitra · Rabat" value="Offerte" />
                    <SummaryRow label="TVA (7%)" value={formatPrice(tax)} />
                  </div>

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-[var(--brand-turquoise-deep)]">{formatPrice(subtotal + tax)}</span>
                  </div>

                  <Button asChild className="w-full rounded-full bg-[var(--brand-turquoise)] py-3 text-[#041515] hover:brightness-110">
                    <Link href="/checkout">Aller au checkout</Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full rounded-full border-[var(--brand-turquoise)]/40 bg-transparent">
                    <Link href="/products">Poursuivre vos choix</Link>
                  </Button>
                  <p className="text-xs text-muted-foreground">Livraison jour-meme sur Kenitra et Rabat, 48h reste du Maroc.</p>
                </Card>
              </motion.div>
            </div>
          )}
        </div>
      </main>
    </PageTransition>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span>{value}</span>
    </div>
  )
}
