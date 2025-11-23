import { Suspense } from "react"
import { listProducts } from "@/lib/products"
import { ProductsClient } from "@/components/products-client"
import { PageTransition } from "@/components/page-transition"

export const dynamic = "force-dynamic"

export default async function ProductsPage() {
  const products = await listProducts()

  return (
    <PageTransition>
      <main className="min-h-screen bg-background pt-28 md:pt-32">
        <Suspense fallback={null}>
          <ProductsClient products={products} />
        </Suspense>
      </main>
    </PageTransition>
  )
}
