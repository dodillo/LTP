"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Languages } from "lucide-react"
import { useMotion as useMotionPreferences } from "@/components/motion-provider"
import { useCart } from "@/hooks/use-cart"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Collections", href: "/shop" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { prefersReducedMotion } = useMotionPreferences()
  const { itemCount, ready } = useCart()
  const cartCount = ready ? itemCount() : 0
  const [langReady, setLangReady] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined") setLangReady(true)
  }, [])

  return (
    <header
      className={`fixed top-0 z-40 w-full transition-all duration-300 ${
        scrolled ? "bg-background/90 backdrop-blur-2xl border-b border-white/10 shadow-[0_25px_70px_rgba(0,0,0,0.2)]" : "bg-transparent"
      }`}
    >
      <div className="hidden border-b border-white/10 bg-gradient-to-r from-[var(--brand-turquoise)]/18 via-background/70 to-[var(--brand-turquoise)]/12 py-2 text-xs uppercase tracking-[0.3em] text-muted-foreground shadow-[0_12px_32px_rgba(0,186,182,0.12)] backdrop-blur md:block">
        <div className="container mx-auto flex items-center justify-between px-4">
          <span className="hidden sm:inline text-foreground/80">Kenitra • Rabat • Livraison jour-meme</span>
          <span className="text-foreground/80">Concierge: +212 6 12 34 56 78</span>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between gap-3 py-3 md:gap-6 md:py-5">
          <Link href="/" className="group flex items-center gap-3 leading-tight">
            <motion.img
              src="/logo.png"
              alt="La Tulipe Turquoise logo"
              className="h-10 w-auto origin-left scale-[1.25] object-contain sm:h-12 sm:scale-[1.35] lg:scale-[1.42]"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            />
            <div className="flex flex-col">
              <motion.span
                className="font-serif text-xl font-semibold text-foreground sm:text-2xl"
                whileHover={prefersReducedMotion ? undefined : { letterSpacing: "0.12em", color: "var(--brand-turquoise)" }}
                transition={{ duration: 0.3 }}
              >
                La Tulipe Turquoise
              </motion.span>
              <span className="text-[0.65rem] uppercase tracking-[0.35em] text-muted-foreground text-center">Art floral signature</span>
              <span className="mt-1 h-px w-20 bg-gradient-to-r from-transparent via-[rgba(0,186,182,0.9)] to-transparent opacity-0 transition group-hover:opacity-100 self-center" />
            </div>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="group relative overflow-hidden py-1">
                <motion.span
                  className="text-sm font-medium tracking-wide text-foreground transition-colors duration-200 group-hover:text-[var(--brand-turquoise)]"
                  whileTap={{
                    scale: 0.92,
                    boxShadow: "0 0 0 8px rgba(0,186,182,0.12)",
                    color: "var(--brand-turquoise)",
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                >
                  {link.name}
                </motion.span>
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[var(--brand-turquoise)] transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 md:gap-4">
            <Link href="/contact" className="hidden md:inline-flex">
              <motion.span
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[linear-gradient(120deg,rgba(0,186,182,0.18),rgba(255,255,255,0.12))] px-5 py-2 text-sm font-medium text-foreground shadow-[0_10px_30px_rgba(0,186,182,0.2)] transition hover:border-[var(--brand-turquoise)]/40 hover:text-[var(--brand-turquoise)]"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: 0.95,
                        boxShadow: "0 0 0 10px rgba(0,186,182,0.15)",
                      }
                }
              >
                Reserve consultation
                <ArrowRight className="h-4 w-4" />
              </motion.span>
            </Link>

            <div className="hidden min-w-0 items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-foreground shadow-[0_12px_28px_rgba(0,186,182,0.15)] md:flex lg:text-[0.7rem] lg:tracking-[0.28em]">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-[var(--brand-turquoise)] shadow-inner lg:h-8 lg:w-8">
                <Languages className="h-4 w-4 lg:h-4 lg:w-4" />
              </span>
              <select
                disabled={!langReady}
                onChange={(e) => (window as any).setGoogleTranslateLanguage?.(e.target.value)}
                className="min-w-[7rem] rounded-full border border-white/10 bg-transparent px-2 py-1 text-[0.75rem] text-foreground focus:outline-none disabled:opacity-40 lg:text-[0.85rem]"
                defaultValue="fr"
              >
                <option value="en">English</option>
                <option value="fr">Francais</option>
                <option value="ar">Arabic</option>
              </select>
            </div>

            <Link href="/cart" className="relative">
              <motion.button
                id="cart-target"
                className="relative rounded-full border border-white/10 p-2 text-foreground transition-colors hover:border-[var(--brand-turquoise)] hover:text-[var(--brand-turquoise)]"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                whileTap={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: 0.94,
                        boxShadow: "0 0 0 10px rgba(0,186,182,0.18)",
                      }
                }
                aria-label="Cart"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <motion.span
                  className="brand-glow absolute -top-1.5 -right-1.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-[var(--brand-turquoise)] px-1 text-[0.6rem] font-semibold text-background"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                >
                  {cartCount}
                </motion.span>
              </motion.button>
            </Link>

            <motion.button
              className="md:hidden rounded-full border border-white/15 p-2.5 text-foreground shadow-[0_10px_25px_rgba(0,0,0,0.12)] backdrop-blur"
              onClick={() => setMobileMenuOpen((open) => !open)}
              whileTap={
                prefersReducedMotion
                  ? { scale: 0.95 }
                  : { scale: 0.95, boxShadow: "0 0 0 12px rgba(0,186,182,0.15)" }
              }
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </motion.button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="mt-2 space-y-3 rounded-2xl border border-white/10 bg-background/95 px-3 py-4 shadow-[0_25px_45px_rgba(5,25,21,0.18)] backdrop-blur md:hidden"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href}>
                  <motion.div
                    className="flex items-center justify-between rounded-xl border border-white/10 px-3 py-3 text-base font-medium text-foreground/90 transition-colors hover:border-[var(--brand-turquoise)] hover:bg-[var(--brand-turquoise-smoke)]"
                    whileTap={
                      prefersReducedMotion
                        ? { scale: 0.98 }
                        : { scale: 0.96, boxShadow: "0 0 0 10px rgba(0,186,182,0.12)" }
                    }
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </motion.div>
                </Link>
              ))}
              <div className="flex items-center justify-between gap-3 px-1.5">
                <div className="flex w-full items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-3 py-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-[var(--brand-turquoise)] shadow-inner sm:h-8 sm:w-8">
                    <Languages className="h-4 w-4" />
                  </span>
                  <select
                    disabled={!langReady}
                    onChange={(e) => (window as any).setGoogleTranslateLanguage?.(e.target.value)}
                    className="w-full rounded-full border border-white/10 bg-transparent px-3 py-1 text-[0.78rem] uppercase tracking-[0.14em] text-foreground transition hover:border-[var(--brand-turquoise)] disabled:opacity-50 sm:text-[0.85rem] sm:tracking-[0.2em]"
                    defaultValue="fr"
                  >
                    <option value="en">English</option>
                    <option value="fr">Francais</option>
                    <option value="ar">Arabic</option>
                  </select>
                </div>
              </div>
              <Link href="/cart">
                <motion.div
                  className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:border-[var(--brand-turquoise)]"
                  whileTap={{ scale: prefersReducedMotion ? 1 : 0.97 }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Cart ({cartCount})
                </motion.div>
              </Link>
            <Link href="/contact">
              <motion.div
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[linear-gradient(120deg,rgba(0,186,182,0.2),rgba(255,255,255,0.08))] px-4 py-2 text-sm font-medium text-foreground"
                whileTap={
                  prefersReducedMotion
                    ? { scale: 0.97 }
                    : { scale: 0.95, boxShadow: "0 0 0 10px rgba(0,186,182,0.12)" }
                }
              >
                Reserve consultation
                <ArrowRight className="h-4 w-4" />
              </motion.div>
            </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
