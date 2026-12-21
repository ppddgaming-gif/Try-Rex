import { NextResponse, type NextRequest } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { signInToFreshDemo } from "@/lib/demo-account"
import { isDemoEmail } from "@/lib/judge-server"

/**
 * The demo banner's "Mulai ulang demo" button: the same rebuild as the demo
 * link, for whoever is signed in to the demo account. Anyone else gets a 404.
 */
export async function POST(request: NextRequest) {
  const user = await getCurrentUser()
  if (!user?.demoMarked || !user.email || !isDemoEmail(user.email)) return new NextResponse(null, { status: 404 })
  return signInToFreshDemo(request, user.email)
}
