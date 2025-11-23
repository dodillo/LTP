"use client"

import Link from "next/link"
import { motion } from "framer-motion"

import { PageTransition } from "@/components/page-transition"
import { Button } from "@/components/ui/button"

export default function ThankYouPage() {
  return (
    <PageTransition>
      <main className="relative min-h-screen overflow-hidden bg-background pb-20 pt-28">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--brand-turquoise-deep)]">Merci</p>
            <h1 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">Votre commande est bien reçue</h1>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">
              Notre concierge florale vous contactera sous peu pour confirmer l&apos;heure, l&apos;adresse et les derniers détails.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mx-auto mt-10 max-w-2xl rounded-3xl border border-[var(--brand-turquoise)]/25 bg-[var(--brand-turquoise-smoke)]/60 p-6 shadow-[0_22px_55px_rgba(5,25,21,0.12)]"
          >
            <div className="grid gap-4 text-sm text-left text-foreground sm:grid-cols-2">
              <InfoBlock label="Livraison" value="Kénitra · Rabat — 7j/7" />
              <InfoBlock label="Conciergerie" value="WhatsApp ou appel, validation en quelques minutes" />
              <InfoBlock label="Suivi" value="Notification d&apos;envoi + photo de l&apos;arrangement" />
              <InfoBlock label="Service" value="Messages personnalisés, carte, rubans, options VIP" />
            </div>
          </motion.div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button asChild className="rounded-full bg-[var(--brand-turquoise)] px-6 py-3 text-[var(--brand-ink)] hover:brightness-110">
              <Link href="/products">Continuer vos choix</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-full border-[var(--brand-turquoise)]/40 bg-transparent px-6 py-3 text-[var(--brand-turquoise-deep)]"
            >
              <Link href="/">Retour à l&apos;accueil</Link>
            </Button>
          </div>
        </div>
      </main>
    </PageTransition>
  )
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
      <p className="text-[0.7rem] uppercase tracking-[0.3em] text-[var(--brand-turquoise-deep)]">{label}</p>
      <p className="mt-2 text-sm text-foreground/90">{value}</p>
    </div>
  )
}
