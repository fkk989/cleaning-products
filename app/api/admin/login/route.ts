import { type NextRequest, NextResponse } from "next/server"
import { validateAdminCredentials, getAdminToken } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Missing email or password" }, { status: 400 })
    }

    if (!validateAdminCredentials(email, password)) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const token = getAdminToken(email)
    const response = NextResponse.json({ success: true, token })

    response.cookies.set("admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 24 * 60 * 60,
    })

    return response
  } catch {
    return NextResponse.json({ error: "Failed to login" }, { status: 500 })
  }
}
