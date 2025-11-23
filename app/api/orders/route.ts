import { NextResponse } from "next/server"
import { z } from "zod"
import { getSupabaseServiceRoleClient } from "@/lib/supabase-client"

const itemSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
  quantity: z.number(),
  image: z.string().optional().nullable(),
})

const orderSchema = z.object({
  customer_name: z.string().min(1),
  phone: z.string().min(3),
  city: z.string().min(2),
  address_notes: z.string().optional().nullable(),
  delivery_window: z.string().optional().nullable(),
  items: z.array(itemSchema).min(1),
  currency: z.string().default("MAD"),
})

export async function POST(request: Request) {
  const json = await request.json().catch(() => null)
  const parsed = orderSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 })
  }

  const { customer_name, phone, city, address_notes, delivery_window, items, currency } = parsed.data
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const total = subtotal // add delivery fees here if needed

  const supabase = getSupabaseServiceRoleClient()
  const { data, error } = await supabase
    .from("orders")
    .insert({
      customer_name,
      phone,
      city,
      address_notes,
      delivery_window,
      currency,
      status: "pending",
      subtotal,
      total,
      items,
    })
    .select("id")
    .single()

  if (error) {
    console.error("Order insert failed", error)
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }

  return NextResponse.json({ id: data.id })
}
