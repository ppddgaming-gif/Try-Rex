import { NextResponse, type NextRequest } from "next/server"
import { judgeAccountFor } from "@/lib/judge-server"
import { createAdminClient } from "@/lib/supabase/admin"
import { createClient } from "@/lib/supabase/server"

/**
 * A judge's link (lib/judge.ts): signs them straight into their judge account.
 * The server asks Supabase for a one-time sign-in token and spends it here, so
 * no email is sent and the judge never leaves the site. An unknown token, or
 * JUDGE_LINKS unset, is a plain 404 that says nothing about judges.
 */
export async function GET(request: NextRequest, ctx: RouteContext<"/juri/[token]">) {
  const { token } = await ctx.params
  const email = judgeAccountFor(token)
  if (!email) return new NextResponse(null, { status: 404 })

  // The first visit creates the judge account: confirmed, with no password, so
  // this link is the only way in. handle_new_user makes its profile as usual.
  const admin = createAdminClient()
  const link = () => admin.auth.admin.generateLink({ type: "magiclink", email })
  let result = await link()
  if (result.error) {
    await admin.auth.admin.createUser({ email, email_confirm: true })
    result = await link()
  }
  const tokenHash = result.data?.properties?.hashed_token
  if (result.error || !tokenHash) return NextResponse.redirect(new URL("/login", request.nextUrl.origin))

  const supabase = await createClient()
  const { error: signInError } = await supabase.auth.verifyOtp({ type: "magiclink", token_hash: tokenHash })
  if (signInError) return NextResponse.redirect(new URL("/login", request.nextUrl.origin))

  const response = NextResponse.redirect(new URL("/dashboard", request.nextUrl.origin))
  response.headers.set("cache-control", "no-store")
  response.headers.set("referrer-policy", "no-referrer")
  return response
}
