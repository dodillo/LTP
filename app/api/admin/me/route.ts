import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function GET() {
  const adminToken = process.env.ADMIN_TOKEN?.trim()
  const cookieToken = (await cookies()).get("admin_token")?.value?.trim()

  if (!adminToken || !cookieToken || cookieToken !== adminToken) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }
  return NextResponse.json({ ok: true })
}
