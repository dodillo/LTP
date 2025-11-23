import { z } from "zod"
import { getSupabaseClient, getSupabaseServiceRoleClient } from "@/lib/supabase-client"

const collectionRow = z.object({
  id: z.string(),
  slug: z.string().min(1).nullish(),
  name: z.string(),
  description: z.string().nullish(),
  // Supabase returns numeric as string; coerce to number
  price_from: z.coerce.number().nullish(),
  banner_image_url: z.string().nullish(),
  highlights: z.array(z.string()).nullish(),
  featured: z.boolean().optional(),
  tags: z.array(z.string()).nullish(),
})

export type CollectionRecord = z.infer<typeof collectionRow>

export async function listCollections({ featured }: { featured?: boolean } = {}) {
  const supabase =
    typeof window === "undefined" && process.env.SUPABASE_SERVICE_ROLE_KEY
      ? getSupabaseServiceRoleClient()
      : getSupabaseClient()
  let query = supabase.from("collections").select("*").order("created_at", { ascending: false })
  if (featured) {
    query = query.eq("featured", true)
  }

  const { data, error } = await query

  if (error) {
    console.error("Failed to load collections", error)
    return []
  }

  const parsed = collectionRow.array().safeParse(data)
  if (!parsed.success) {
    console.error("Collection parsing failed", parsed.error)
    return []
  }

  // Keep the shape consistent with UI expectations (snake_case properties)
  return parsed.data.map((item) => ({
    id: item.id,
    slug: item.slug || item.id,
    name: item.name,
    description: item.description ?? "",
    price_from: item.price_from ?? 0,
    banner_image_url: item.banner_image_url && item.banner_image_url.trim() ? item.banner_image_url : "/luxury-flower-bouquet-arrangement.jpg",
    highlights: item.highlights ?? [],
    featured: item.featured ?? false,
    tags: item.tags ?? [],
  }))
}
