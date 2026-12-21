import type { NextRequest } from "next/server"
import { buildCsp, newNonce } from "@/lib/csp"
import { updateSession } from "@/lib/supabase/middleware"

// Next 16's name for middleware. Sets the per-request Content-Security-Policy,
// keeps the Supabase session fresh and guards /dashboard; the session rules live
// in lib/supabase/middleware.ts.
export async function proxy(request: NextRequest) {
  const nonce = newNonce()
  const csp = buildCsp({
    nonce,
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
    dev: process.env.NODE_ENV === "development",
    // Behind Vercel's proxy the forwarded header carries the visitor's protocol.
    // Either one saying https keeps the upgrade, so only a plain-http server drops it.
    https: request.nextUrl.protocol === "https:" || request.headers.get("x-forwarded-proto") === "https",
  })

  // updateSession forwards these request headers to the render. Next reads the
  // nonce from the CSP header and stamps its own scripts; app/layout.tsx reads
  // x-nonce for PREFS_BOOT. Setting them here also overwrites anything a client sent.
  request.headers.set("x-nonce", nonce)
  request.headers.set("content-security-policy", csp)

  const response = await updateSession(request)
  response.headers.set("content-security-policy", csp)
  return response
}

export const config = {
  // Skip static assets and image optimisation so redirects never block them.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
}
