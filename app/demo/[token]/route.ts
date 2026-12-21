import { NextResponse, type NextRequest } from "next/server"
import { signInToFreshDemo } from "@/lib/demo-account"
import { demoAccountFor } from "@/lib/judge-server"

/**
 * The demo link: rebuilds the demo account with fresh sample data on every
 * visit and signs in to it. An unknown token, or DEMO_LINK unset, is a plain 404.
 */
export async function GET(request: NextRequest, ctx: RouteContext<"/demo/[token]">) {
  const { token } = await ctx.params
  const email = demoAccountFor(token)
  if (!email) return new NextResponse(null, { status: 404 })
  return signInToFreshDemo(request, email)
}
