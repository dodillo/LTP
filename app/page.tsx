import { HeroSection } from "@/components/hero-section"
import { BrandIdentity } from "@/components/brand-identity"
import { SignatureExperiences } from "@/components/signature-experiences"
import { Craftsmanship } from "@/components/craftsmanship"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection
        title="Haute floral atelier"
        subtitle="Des scénographies florales luxueuses imaginées à Rabat et Kénitra : bouquets signature, installations couture, service concierge 7j/7."
        kicker="La Tulipe Turquoise"
        ctaPrimaryLabel="Découvrir nos bouquets"
        ctaPrimaryHref="/products"
        ctaSecondaryLabel="Parler au concierge"
        ctaSecondaryHref="/contact"
      />
      <BrandIdentity />
      <SignatureExperiences />
      <Craftsmanship />
    </main>
  )
}
