"use client"

import { motion } from "framer-motion"
import Link from "next/link"

const footerSections = {
  Atelier: [
    { name: "À propos", href: "/about" },
    { name: "Kenitra Studio", href: "/contact" },
    { name: "Rabat Studio", href: "/contact" },
  ],
  Service: [
    { name: "Contact", href: "/contact" },
    { name: "Livraison Maroc", href: "/delivery" },
    { name: "FAQ", href: "/faq" },
  ],
  Legal: [
    { name: "Confidentialité", href: "/privacy" },
    { name: "Conditions", href: "/terms" },
    { name: "Retours", href: "/returns" },
  ],
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-gradient-to-t from-[#03171b] via-[#041f22] to-[#062b2d] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(0,186,182,0.25),transparent_55%),radial-gradient(circle_at_80%_20%,rgba(159,247,239,0.2),transparent_55%)]" />
      </div>

      <div className="container relative mx-auto px-4 py-16 md:py-20">
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[0.7rem] uppercase tracking-[0.35em] text-[var(--brand-turquoise-soft)]">
              Depuis 2009
              <span className="h-px w-6 bg-white/30" />
              Maison Turquoise
            </div>
            <h3 className="mt-5 font-serif text-2xl font-bold text-white">La Tulipe Turquoise</h3>
            <p className="mt-4 text-sm font-light leading-relaxed text-white/70">
              Art floral couture depuis le Maroc, livré à Kenitra et Rabat avec conciergerie.
            </p>
            <div className="flex gap-4 mt-6">
              {[
                { icon: "f", label: "Facebook" },
                { icon: "I", label: "Instagram" },
                { icon: "X", label: "Twitter" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm font-bold text-white/80 transition hover:border-[var(--brand-turquoise-soft)] hover:text-[var(--brand-turquoise-soft)]"
                  whileHover={{ scale: 1.1 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          {Object.entries(footerSections).map(([section, links], idx) => (
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/80">{section}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm font-light text-white/60 transition hover:text-[var(--brand-turquoise-soft)]"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <motion.div
          className="my-8 border-t border-white/10"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.6 }}
          style={{ transformOrigin: "left" }}
        />

        {/* Bottom */}
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-light text-white/60">
            Copyright 2025 La Tulipe Turquoise. All rights reserved. Premium floral delivery.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="text-xs font-light text-white/60 transition hover:text-[var(--brand-turquoise-soft)]"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-xs font-light text-white/60 transition hover:text-[var(--brand-turquoise-soft)]"
            >
              Terms
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
