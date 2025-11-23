import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { z } from "zod"
import { getSupabaseServiceRoleClient } from "@/lib/supabase-client"

async function isAdmin() {
  const adminToken = process.env.ADMIN_TOKEN
  const cookieToken = (await cookies()).get("admin_token")?.value
  return Boolean(adminToken && cookieToken && adminToken === cookieToken)
}

const upsertSchema = z.object({
  id: z.string().uuid().optional(),
  customer_name: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  city: z.string().optional().nullable(),
  address_notes: z.string().optional().nullable(),
  delivery_window: z.string().optional().nullable(),
  subtotal: z.number().optional().nullable(),
  total: z.number().optional().nullable(),
  currency: z.string().optional(),
  status: z.string().optional(),
  items: z.unknown().optional(), // client sends JSON array/object
})

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  const supabase = getSupabaseServiceRoleClient()
  const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const json = await request.json().catch(() => null)
  const parsed = upsertSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const supabase = getSupabaseServiceRoleClient()
  const payload = {
    ...parsed.data,
    status: parsed.data.status ?? "pending",
    currency: parsed.data.currency ?? "MAD",
  }

  const { error } = await supabase.from("orders").upsert(payload, { onConflict: "id" })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}

export async function DELETE(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 })

  const supabase = getSupabaseServiceRoleClient()
  const { error } = await supabase.from("orders").delete().eq("id", id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}
