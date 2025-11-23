import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { getSupabaseServiceRoleClient } from "@/lib/supabase-client"
import crypto from "crypto"

async function isAdmin() {
  const adminToken = process.env.ADMIN_TOKEN?.trim()
  const cookieToken = (await cookies()).get("admin_token")?.value?.trim()
  return Boolean(adminToken && cookieToken && adminToken === cookieToken)
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json(
      { error: "Supabase credentials missing", hint: "Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, then restart the dev server." },
      { status: 500 }
    )
  }

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return NextResponse.json({ error: "Expected multipart form data" }, { status: 400 })
  }

  const file = form.get("file")
  const bucket = String(form.get("bucket") || "uploads")
  const folder = String(form.get("folder") || "").replace(/\/+$/, "")
  const filename = form.get("filename") ? String(form.get("filename")) : undefined
  const contentType = (file as File | null)?.type || "image/jpeg"

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing file" }, { status: 400 })
  }

  let supabase
  try {
    supabase = getSupabaseServiceRoleClient()
  } catch (err: any) {
    return NextResponse.json(
      {
        error: err?.message ?? "Supabase service client init failed",
        hint: "Verify SUPABASE_SERVICE_ROLE_KEY and restart the dev server.",
      },
      { status: 500 }
    )
  }

  const randomName = filename || `${crypto.randomUUID()}.jpg`
  const safeFolder = folder ? folder : ""
  const path = safeFolder ? `${safeFolder}/${randomName}` : randomName

  // ensure bucket exists: if not, attempt to create it (idempotent)
  const ensureBucket = async () => {
    const { error: bucketErr } = await supabase.storage.createBucket(bucket, { public: true })
    if (bucketErr && !bucketErr.message.toLowerCase().includes("already exists")) {
      throw bucketErr
    }
  }

  try {
    await ensureBucket()
    const { error } = await supabase.storage.from(bucket).upload(path, file, {
      contentType,
      upsert: true,
    })
    if (error) {
      return NextResponse.json(
        {
          error: error.message,
          bucket,
          path,
          hint: "Check bucket permissions or service role key.",
          supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
          details: error,
        },
        { status: 500 }
      )
    }
  } catch (err: any) {
    return NextResponse.json(
      {
        error: err?.message ?? "Unable to upload file",
        bucket,
        path,
        hint: "Verify bucket exists and service role key is valid.",
        supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
        details: err,
      },
      { status: 500 }
    )
  }

  return NextResponse.json({
    path,
    publicUrl: supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl,
    bucket,
    contentType,
  })
}
