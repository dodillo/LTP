"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { motion } from "framer-motion"

import { PageTransition } from "@/components/page-transition"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCart } from "@/hooks/use-cart"
import { useToast } from "@/components/ui/use-toast"

export default function CheckoutPage() {
  const { items, total, ready, clearCart } = useCart()
  const router = useRouter()
  const { toast } = useToast()

  const [customerName, setCustomerName] = useState("")
  const [phone, setPhone] = useState("")
  const [city, setCity] = useState("")
  const [deliveryWindow, setDeliveryWindow] = useState("")
  const [addressNotes, setAddressNotes] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const cartIsEmpty = ready && items.length === 0
  const subtotal = ready ? total() : 0
  const formatPrice = (value: number) =>
    Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD", maximumFractionDigits: 0 }).format(value)

  const handleConfirm = async () => {
    if (!ready || items.length === 0 || submitting) return
    setSubmitting(true)
    const payload = {
      customer_name: customerName || "Client",
      phone,
      city,
      delivery_window: deliveryWindow || null,
      address_notes: addressNotes || null,
      currency: "MAD",
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image ?? null,
      })),
    }

    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      toast({ title: "Commande impossible", description: "Réessayez ou contactez la concierge.", duration: 2500 })
      setSubmitting(false)
      return
    }

    clearCart()
    router.push("/thank-you")
  }

  return (
    <PageTransition>
      <main className="min-h-screen bg-background pb-16 pt-28">
        <div className="container mx-auto max-w-5xl space-y-10 px-4">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--brand-turquoise-deep)]">Checkout</p>
            <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">Finaliser votre commande</h1>
            <p className="max-w-3xl text-muted-foreground">
              Un récapitulatif clair, vos coordonnées, puis notre concierge florale vous confirme en quelques minutes.
            </p>
          </div>

          {!ready ? (
            <Card className="rounded-3xl border border-border/60 bg-background/80 p-10 text-center text-muted-foreground">Préparation de votre panier...</Card>
          ) : cartIsEmpty ? (
            <Card className="rounded-3xl border border-border/60 bg-background/80 p-10 text-center">
              <p className="mb-2 text-lg font-semibold text-foreground">Votre panier est vide.</p>
              <p className="mb-6 text-muted-foreground">Ajoutez une création depuis nos pages Produits.</p>
              <Button asChild className="rounded-full bg-[var(--brand-turquoise)] px-6 py-3 text-[#041515] hover:brightness-110">
                <Link href="/products">Retour aux produits</Link>
              </Button>
            </Card>
          ) : (
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <Card className="rounded-3xl border border-white/10 bg-[var(--brand-turquoise-smoke)]/70 p-6 shadow-[0_22px_55px_rgba(5,25,21,0.12)]">
                <h2 className="text-lg font-semibold text-foreground">Vos coordonnées</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nom complet</Label>
                    <Input id="name" placeholder="Ex. Salma El Idrissi" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone</Label>
                    <Input id="phone" placeholder="+212 6..." value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">Ville</Label>
                    <Input id="city" placeholder="Rabat, Kénitra, Casablanca..." value={city} onChange={(e) => setCity(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="delivery">Créneau souhaité</Label>
                    <Input id="delivery" placeholder="Aujourd'hui, demain matin..." value={deliveryWindow} onChange={(e) => setDeliveryWindow(e.target.value)} />
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <Label htmlFor="notes">Notes / adresse</Label>
                    <Input id="notes" placeholder="Résidence, étage, message, instructions..." value={addressNotes} onChange={(e) => setAddressNotes(e.target.value)} />
                  </div>
                </div>
              </Card>

              <Card className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-background/85 p-6 shadow-[0_22px_55px_rgba(5,25,21,0.12)]">
                <h2 className="text-lg font-semibold text-foreground">Récapitulatif</h2>
                <div className="divide-y divide-border rounded-2xl border border-border/60 bg-background/60">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-3 p-4">
                      <div>
                        <p className="font-medium text-foreground">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Quantité × {item.quantity}</p>
                      </div>
                      <span className="text-sm font-semibold text-[var(--brand-turquoise-deep)]">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex justify-between text-foreground">
                    <span>Sous-total</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Livraison Kénitra – Rabat</span>
                    <span className="text-[var(--brand-turquoise-deep)]">Offerte</span>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-[var(--brand-turquoise-smoke)]/80 px-4 py-3">
                  <span className="text-base font-semibold text-foreground">Total estimé</span>
                  <span className="text-lg font-bold text-[var(--brand-turquoise-deep)]">{formatPrice(subtotal)}</span>
                </div>

                <motion.div initial={{ opacity: 0.8 }} whileHover={{ scale: 1.01, opacity: 1 }}>
                  <Button
                    onClick={handleConfirm}
                    className="w-full rounded-full bg-[var(--brand-turquoise)] py-3 text-[var(--brand-ink)] shadow-[0_18px_45px_rgba(0,186,182,0.32)] transition hover:brightness-110 disabled:opacity-60"
                    disabled={submitting}
                  >
                    {submitting ? "Confirmation..." : "Confirmer et appeler la concierge"}
                  </Button>
                </motion.div>
                <p className="text-xs text-muted-foreground">Vous recevrez un appel ou WhatsApp 7j/7 pour confirmer le lieu, l'heure et les messages personnalisés.</p>
              </Card>
            </div>
          )}
        </div>
      </main>
    </PageTransition>
  )
}
