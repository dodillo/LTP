import { Suspense } from "react"
import { listCollections } from "@/lib/collections"
import { CollectionsGrid } from "@/components/collections-grid"
import { PageTransition } from "@/components/page-transition"

export const dynamic = "force-dynamic"

export default async function CollectionsPage() {
  const collections = await listCollections()

  return (
    <PageTransition>
      <main className="min-h-screen bg-background pt-28 md:pt-32">
        <Suspense fallback={null}>
          <CollectionsGrid collections={collections} />
        </Suspense>
      </main>
    </PageTransition>
  )
}
