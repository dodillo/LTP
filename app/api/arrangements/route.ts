import { arrangementInsertSchema, mapInsertPayload } from "@/lib/arrangements"
import { getSupabaseClient, getSupabaseServiceRoleClient } from "@/lib/supabase-client"
import { NextResponse } from "next/server"

const INTERNAL_TOKEN = process.env.INTERNAL_API_TOKEN

function jsonError(message: string, options?: { status?: number; details?: unknown }) {
  return NextResponse.json(
    {
      error: {
        message,
        details: options?.details ?? null,
      },
    },
    { status: options?.status ?? 500 }
  )
}

export async function GET() {
  try {
    const supabase = getSupabaseClient()
    const { data, error } = await supabase
      .from("arrangements")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(24)

    if (error) {
      return jsonError("Unable to load arrangements.", { status: 502, details: error.message })
    }

    return NextResponse.json({ data })
  } catch (error) {
    return jsonError("Unexpected error while fetching arrangements.", { details: (error as Error).message })
  }
}

export async function POST(request: Request) {
  if (!INTERNAL_TOKEN) {
    return jsonError("INTERNAL_API_TOKEN must be configured on the server.", { status: 500 })
  }

  const authHeader = request.headers.get("authorization")
  const token = authHeader?.replace("Bearer ", "")
  if (token !== INTERNAL_TOKEN) {
    return jsonError("Unauthorized request.", { status: 401 })
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return jsonError("Request body must be valid JSON.", { status: 400 })
  }

  const parsed = arrangementInsertSchema.safeParse(payload)
  if (!parsed.success) {
    return jsonError("Validation failed.", { status: 400, details: parsed.error.flatten() })
  }

  try {
    const supabase = getSupabaseServiceRoleClient()
    const { data, error } = await supabase.from("arrangements").insert(mapInsertPayload(parsed.data)).select().single()

    if (error) {
      return jsonError("Unable to create arrangement.", { status: 502, details: error.message })
    }

    return NextResponse.json({ data }, { status: 201 })
  } catch (error) {
    return jsonError("Unexpected error while creating arrangement.", { details: (error as Error).message })
  }
}
