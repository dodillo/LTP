"use client"

import { motion } from "framer-motion"
import { Flower2, Leaf, Palette, Sparkle, Truck } from "lucide-react"
import { useMotion as useMotionPreferences } from "@/components/motion-provider"

const JOURNEY_STEPS = [
  {
    icon: <Leaf className="h-5 w-5" />,
    title: "Approvisionnement a l aube aupres de producteurs marocains",
    description: "Fleurs coupees a Skhirat, Benslimane et Souss; varietes internationales seulement si la palette l exige.",
    detail: "Chaque tige est scannee, plongee en bain mineral 24h puis nebulisee avant la mise en forme.",
  },
  {
    icon: <Palette className="h-5 w-5" />,
    title: "Creations haute couture dans notre atelier",
    description: "Moodboards turquoise, harmonies lumiere, vases souffles a Casablanca, rubans teints maison pour votre histoire.",
    detail: "Compositions realisees couche par couche avec cablage precis, rubans de soie et melanges de parfums sur mesure.",
  },
  {
    icon: <Truck className="h-5 w-5" />,
    title: "Livraison et mise en scene concierge",
    description: "Transport climatise Kenitra-Rabat-Casablanca, equipe de stylisme pour placer, repasser a la vapeur et photographier sur place.",
    detail: "Votre concierge laisse rituels de soin, bande son via QR code et mot manuscrit scelle dans une cire parfumee.",
  },
]

export function Craftsmanship() {
  const { prefersReducedMotion } = useMotionPreferences()

  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-background via-background/70 to-transparent"
          animate={{ opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(12,176,192,0.18),transparent_55%)]"
          animate={{ rotate: prefersReducedMotion ? 0 : [0, 5, -3, 0] }}
          transition={{ duration: 22, repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      </div>

      <div className="container relative z-10 mx-auto max-w-5xl px-4">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <motion.span
            className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-background/70 px-4 py-2 text-xs uppercase tracking-[0.3em] text-muted-foreground backdrop-blur"
            initial={{ opacity: 0, y: -8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Sparkle className="h-3.5 w-3.5 text-accent" />
            The La Tulipe Turquoise Ritual
          </motion.span>
          <motion.h2
            className="mt-6 font-serif text-4xl text-foreground md:text-5xl"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.1, duration: 0.7, ease: "easeOut" }}
          >
            Chaque installation est un recit immersif qui sollicite les cinq sens.
          </motion.h2>
          <motion.p
            className="mt-4 text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
          >
            Suivez le parcours, du champ de fleurs marocain jusqu au final. Notre atelier orchestre chaque instant avec une precision couture, un souci de durabilite et une touche de theatre.
          </motion.p>
        </div>

        <div className="relative">
          <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-[#0cb0c0]/40 via-foreground/10 to-transparent md:block" />
          {!prefersReducedMotion && (
            <motion.div
              className="absolute left-5 top-0 hidden h-full w-[2px] bg-[linear-gradient(180deg,rgba(0,186,182,0.4),rgba(0,186,182,0))] md:block"
              animate={{ y: ["0%", "100%"] }}
              transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            />
          )}

          <div className="space-y-10">
            {JOURNEY_STEPS.map((step, index) => (
              <motion.article
                key={step.title}
                className="relative overflow-hidden rounded-3xl border border-foreground/10 bg-background/70 p-8 shadow-[0_30px_60px_rgba(9,164,176,0.08)] backdrop-blur"
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.01, boxShadow: "0 36px 70px rgba(9,164,176,0.12)" }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: 0.1 * index, duration: 0.8, ease: "easeOut" }}
              >
                <motion.div
                  className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full bg-gradient-to-br from-[#0cb0c0]/20 via-white/5 to-transparent blur-2xl"
                  animate={{
                    scale: prefersReducedMotion ? 1 : [1, 1.12, 1],
                    rotate: prefersReducedMotion ? 0 : [0, 6, -4, 0],
                  }}
                  transition={{ duration: 18, repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                />

                <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-12">
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-foreground/10 bg-background/80 text-foreground shadow-inner">
                    <motion.span
                      className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0cb0c0]/30 via-transparent to-[#73f5ff]/30 blur-lg"
                      animate={{ opacity: prefersReducedMotion ? 0.4 : [0.25, 0.5, 0.25] }}
                      transition={{ duration: 10, repeat: prefersReducedMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                    />
                    <span className="relative text-accent">{step.icon}</span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <span className="h-px w-8 bg-foreground/15" />
                      <span>Chapter</span>
                    </div>
                    <h3 className="font-serif text-2xl text-foreground md:text-3xl">{step.title}</h3>
                    <p className="text-base text-muted-foreground">{step.description}</p>
                    <p className="text-sm text-muted-foreground/80">{step.detail}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl border border-foreground/10 bg-background/70 px-6 py-8 text-center shadow-[0_30px_60px_rgba(9,164,176,0.08)] backdrop-blur md:flex-row md:text-left"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">For signature events</p>
            <p className="mt-3 font-serif text-2xl text-foreground">
            Customize your La Tulipe Turquoise ritual with a private floral fitting in our atelier.
            </p>
          </div>
          <motion.a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-foreground/50"
            whileHover={{ scale: prefersReducedMotion ? 1 : 1.03 }}
            whileTap={{ scale: prefersReducedMotion ? 1 : 0.97 }}
          >
            Reserve a consultation
            <Flower2 className="h-4 w-4 text-accent" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
