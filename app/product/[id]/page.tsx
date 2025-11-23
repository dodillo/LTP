import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { arrangementIdSchema } from "@/lib/arrangements"
import { getSupabaseClient } from "@/lib/supabase-client"
import { PageTransition } from "@/components/page-transition"
import { ProductGallery } from "@/components/product-gallery"
import { ProductDetails } from "@/components/product-details"

const fallbackImages = [
  "/romantic-red-roses-bouquet-arrangement-elegant-pro.jpg",
  "/luxury-premium-exotic-flowers-arrangement-professi.jpg",
  "/dark-purple-flowers-arrangement-luxury.jpg",
]

type ArrangementRecord = {
  id: string
  name: string
  description: string | null
  price: number
  main_image_url: string | null
  tags: string[] | null
  created_at: string
  delivery_window?: string | null
}

async function loadProduct(idOrSlug: string) {
  const supabase = getSupabaseClient()
  const query = supabase.from("arrangements").select("*", { count: "exact", head: false }).limit(1)
  const isUuid = /^[0-9a-fA-F-]{36}$/.test(idOrSlug)
  const { data, error } =
    isUuid
      ? await query.eq("id", idOrSlug).maybeSingle<ArrangementRecord>()
      : await query.eq("slug", idOrSlug).maybeSingle<ArrangementRecord>()

  if (error) {
    throw new Error(error.message)
  }

  if (!data) {
    return null
  }

  return {
    id: data.id,
    name: data.name,
    description:
      data.description ??
      "Atelier marocain : brumisation minerale, capsules parfum et rubans prepares avant remise concierge.",
    price: data.price,
    mainImage: data.main_image_url,
    tags: data.tags?.length ? data.tags : ["Edition limitee"],
    deliveryDate: data.delivery_window ?? "Jour-meme Kenitra et Rabat, 48h reste du Maroc",
  }
}

type PageParams = {
  params: { id: string }
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const parsedId = arrangementIdSchema.safeParse(params.id)
  if (!parsedId.success) {
    return {
      title: "Product not found",
    }
  }

  let product = null
  try {
    product = await loadProduct(parsedId.data)
  } catch {
    return {
      title: "Product not found",
    }
  }

  if (!product) {
    return {
      title: "Product not found",
    }
  }

  return {
    title: `${product.name} | La Tulipe Turquoise Atelier`,
    description: product.description.slice(0, 150),
  }
}

export default async function ProductPage({ params }: PageParams) {
  const parsedId = arrangementIdSchema.safeParse(params.id)
  if (!parsedId.success) {
    notFound()
  }

  let product = null
  try {
    product = await loadProduct(parsedId.data)
  } catch (error) {
    console.error("Error loading product", error)
    notFound()
  }

  if (!product) {
    notFound()
  }

  const gallery = [product.mainImage, ...fallbackImages].filter(Boolean) as string[]

  return (
    <PageTransition>
      <main className="min-h-screen bg-background pb-24 pt-28 md:pt-32">
        <section className="border-b border-border/60 bg-gradient-to-br from-[#02181b] via-[#053136] to-background px-4 py-16 text-white">
          <div className="container mx-auto">
            <p className="text-xs uppercase tracking-[0.4em] text-[var(--brand-turquoise-soft)]">La Tulipe Turquoise atelier</p>
            <h1 className="mt-4 text-4xl font-semibold md:text-6xl">{product.name}</h1>
            <p className="mt-4 max-w-3xl text-lg text-white/80">{product.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/25 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.4em] text-white/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto mt-12 grid gap-10 px-4 lg:grid-cols-[1.05fr,0.95fr]">
          <div className="rounded-[32px] border border-border/60 bg-background/80 p-4">
            <ProductGallery images={gallery} />
          </div>
          <div className="rounded-[32px] border border-border/60 bg-gradient-to-b from-background/90 to-background/40 p-6">
            <ProductDetails
              id={product.id}
              name={product.name}
              price={product.price}
              rating={4.9}
              reviews={214}
              description={product.description}
              inStock
              deliveryDate={product.deliveryDate}
              image={product.mainImage}
            />
          </div>
        </section>

        <section className="container mx-auto mt-16 grid gap-8 px-4 lg:grid-cols-2">
          <article className="rounded-[32px] border border-border/60 bg-background/85 p-8">
            <header className="flex flex-col gap-4">
              <p className="text-xs uppercase tracking-[0.45em] text-muted-foreground">Signature parfum</p>
              <h2 className="text-3xl font-semibold text-foreground">Arc olfactif</h2>
              <p className="text-muted-foreground">
                Chaque bouquet arrive avec un atomiseur capture par nos parfumeurs, inspire des fermes marocaines.
              </p>
            </header>
            <div className="mt-8 space-y-6">
              {[
                { name: "Tete", note: "Agrumes champagne et baies roses" },
                { name: "Coeur", note: "Orchidee vanille et rose carmin" },
                { name: "Fond", note: "Ambre fume et bois doux" },
              ].map((note) => (
                <div key={note.name} className="flex items-center justify-between rounded-2xl border border-border/50 p-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{note.name}</p>
                    <p className="text-lg text-foreground">{note.note}</p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border/50 text-xs uppercase tracking-[0.4em] text-muted-foreground">
                    {note.name.charAt(0)}
                  </span>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[32px] border border-border/60 bg-gradient-to-br from-background via-background/80 to-background/40 p-8">
            <header className="flex flex-col gap-4">
              <p className="text-xs uppercase tracking-[0.45em] text-muted-foreground">Rituel de remise</p>
              <h2 className="text-3xl font-semibold text-foreground">Ce qui accompagne le bouquet</h2>
            </header>
            <div className="mt-8 space-y-6">
              {[
                "Hydratation: notice bain mineral pour conserver les petales 72h.",
                "Capsule parfum: micro atomiseur pour raviver le profil olfactif a l arrivee.",
                "Playlist et conseils: QR pour musique, placement et lumiere.",
              ].map((detail, index) => (
                <div key={detail} className="rounded-2xl border border-border/50 bg-background/40 p-4">
                  <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Etape {index + 1}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{detail}</p>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>
    </PageTransition>
  )
}
