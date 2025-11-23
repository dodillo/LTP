import { arrangementIdSchema, arrangementUpdateSchema, mapUpdatePayload } from "@/lib/arrangements"
import { getSupabaseServiceRoleClient } from "@/lib/supabase-client"
import { NextResponse } from "next/server"

const INTERNAL_TOKEN = process.env.INTERNAL_API_TOKEN

const unauthorized = NextResponse.json({ error: { message: "Unauthorized request." } }, { status: 401 })

function ensureAuthorized(request: Request) {
  if (!INTERNAL_TOKEN) {
    return NextResponse.json({ error: { message: "INTERNAL_API_TOKEN must be configured." } }, { status: 500 })
  }

  const token = request.headers.get("authorization")?.replace("Bearer ", "")
  if (token !== INTERNAL_TOKEN) {
    return unauthorized
  }

  return null
}

function invalidId() {
  return NextResponse.json({ error: { message: "Invalid arrangement id." } }, { status: 400 })
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = ensureAuthorized(request)
  if (authError) return authError

  const { id } = await params
  const parsedId = arrangementIdSchema.safeParse(id)
  if (!parsedId.success) return invalidId()

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: { message: "Request body must be valid JSON." } }, { status: 400 })
  }

  const parsedBody = arrangementUpdateSchema.safeParse(body)
  if (!parsedBody.success) {
    return NextResponse.json(
      { error: { message: "Validation failed.", details: parsedBody.error.flatten() } },
      { status: 400 }
    )
  }

  try {
    const supabase = getSupabaseServiceRoleClient()
    const { data, error } = await supabase
      .from("arrangements")
      .update(mapUpdatePayload(parsedBody.data))
      .eq("id", parsedId.data)
      .select()
      .maybeSingle()

    if (error) {
      return NextResponse.json({ error: { message: "Unable to update arrangement.", details: error.message } }, { status: 502 })
    }

    if (!data) {
      return NextResponse.json({ error: { message: "Arrangement not found." } }, { status: 404 })
    }

    return NextResponse.json({ data })
  } catch (error) {
    return NextResponse.json(
      { error: { message: "Unexpected error while updating arrangement.", details: (error as Error).message } },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = ensureAuthorized(request)
  if (authError) return authError

  const { id } = await params
  const parsedId = arrangementIdSchema.safeParse(id)
  if (!parsedId.success) return invalidId()

  try {
    const supabase = getSupabaseServiceRoleClient()
    const { data, error } = await supabase
      .from("arrangements")
      .delete()
      .eq("id", parsedId.data)
      .select()
      .maybeSingle()

    if (error) {
      return NextResponse.json({ error: { message: "Unable to delete arrangement.", details: error.message } }, { status: 502 })
    }

    if (!data) {
      return NextResponse.json({ error: { message: "Arrangement not found." } }, { status: 404 })
    }

    return NextResponse.json({ data })
  } catch (error) {
    return NextResponse.json(
      { error: { message: "Unexpected error while deleting arrangement.", details: (error as Error).message } },
      { status: 500 }
    )
  }
}
