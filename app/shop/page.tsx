import { listCollections } from "@/lib/collections"
import { ShopPage } from "@/components/shop-page"

export const dynamic = "force-dynamic"

export default async function Shop() {
  let collections = await listCollections({ featured: true })
  // If no featured collections, fall back to all collections
  if (!collections.length) {
    collections = await listCollections()
  }

  return (
    <ShopPage
      collections={collections}
      heroKicker="Capsules florales"
      heroTitle="Editions limitées La Tulipe Turquoise"
      heroSubtitle="Des ensembles imaginés pour les salons de Rabat, les terrasses de Kénitra et les soirées au bord de l'Atlantique."
    />
  )
}
