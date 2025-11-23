import { z } from "zod"
import { getSupabaseClient } from "@/lib/supabase-client"

const arrangementRow = z.object({
  id: z.string(),
  slug: z.string().nullish(),
  name: z.string(),
  description: z.string().nullish(),
  price: z.number(),
  currency: z.string().optional(),
  category: z.string().nullish(),
  tags: z.array(z.string()).nullish(),
  main_image_url: z.string().nullish(),
  gallery_urls: z.array(z.string()).nullish(),
  delivery_window: z.string().nullish(),
  featured: z.boolean().optional(),
})

export type ProductRecord = z.infer<typeof arrangementRow>

export async function listProducts() {
  const supabase = getSupabaseClient()
  const { data, error } = await supabase
    .from("arrangements")
    .select("*")
    .eq("status", "active")
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Failed to load products", error)
    return []
  }

  const parsed = arrangementRow.array().safeParse(data)
  if (!parsed.success) {
    console.error("Product parsing failed", parsed.error)
    return []
  }

  return parsed.data.map((item) => ({
    id: item.id,
    slug: item.slug ?? item.id,
    name: item.name,
    description:
      item.description ??
      "Palette turquoise, hydratation 72h et capsule parfum livrees par notre conciergerie Kenitra et Rabat.",
    price: item.price,
    currency: item.currency ?? "MAD",
    category: item.category ?? "Bouquets",
    tags: item.tags ?? [],
    mainImage:
      item.main_image_url ??
      "/romantic-red-roses-bouquet-arrangement-elegant-pro.jpg",
    gallery: item.gallery_urls ?? [],
    deliveryWindow: item.delivery_window ?? "Jour-meme Kenitra et Rabat",
    featured: item.featured ?? false,
  }))
}
