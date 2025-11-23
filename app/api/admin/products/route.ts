import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { z } from "zod"
import { getSupabaseServiceRoleClient } from "@/lib/supabase-client"

const asOptionalSlug = z.preprocess(
  (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
  z.string().trim().min(1)
)

function slugify(input: string) {
  return input
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || undefined
}

const asNumber = z.preprocess((v) => {
  const n = typeof v === "string" ? Number(v) : v
  return Number.isFinite(n) ? n : 0
}, z.number())

const productSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), z.string().optional()),
  name: z.string().min(1),
  description: z.string().nullable().optional(),
  price: asNumber.optional().default(0),
  currency: z.string().min(1).default("MAD"),
  category: z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? null : v), z.string().nullable()).optional(),
  tags: z.array(z.string()).optional(),
  main_image_url: z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? null : v), z.string().nullable()).optional(),
  gallery_urls: z.array(z.string()).optional(),
  delivery_window: z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? null : v), z.string().nullable()).optional(),
  featured: z.boolean().optional(),
  status: z.string().default("active"),
})

async function isAdmin() {
  const adminToken = process.env.ADMIN_TOKEN?.trim()
  const cookieToken = (await cookies()).get("admin_token")?.value?.trim()
  return Boolean(adminToken && cookieToken && adminToken === cookieToken)
}

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const supabase = getSupabaseServiceRoleClient()
  const { data, error } = await supabase.from("arrangements").select("*").order("created_at", { ascending: false })
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
  return NextResponse.json(data)
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const json = await request.json().catch(() => null)
  const parsed = productSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const supabase = getSupabaseServiceRoleClient()
  const payload = {
    id: parsed.data.id,
    slug: parsed.data.slug ?? slugify(parsed.data.name),
    name: parsed.data.name,
    description: parsed.data.description ?? null,
    price: parsed.data.price,
    currency: parsed.data.currency,
    category: parsed.data.category ?? null,
    tags: parsed.data.tags ?? [],
    main_image_url: parsed.data.main_image_url ?? null,
    gallery_urls: parsed.data.gallery_urls ?? [],
    delivery_window: parsed.data.delivery_window ?? null,
    featured: parsed.data.featured ?? false,
    status: parsed.data.status ?? "active",
  }

  const { error } = await supabase.from("arrangements").upsert(payload, { onConflict: "id" })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}

export async function DELETE(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 })
  }
  const supabase = getSupabaseServiceRoleClient()
  const { error } = await supabase.from("arrangements").delete().eq("id", id)
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
  return NextResponse.json({ ok: true })
}
