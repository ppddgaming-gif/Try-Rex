import "server-only"
import { NextResponse, type NextRequest } from "next/server"
import { openAccount } from "@/lib/demo/accounts"
import { demoAttempts } from "@/lib/demo-seed"
import { ONBOARDING_VERSION, type OnboardingRecord } from "@/lib/onboarding"
import { createAdminClient } from "@/lib/supabase/admin"
import { createClient } from "@/lib/supabase/server"

/**
 * Rebuilds the shared demo account from scratch and returns a one-time sign-in
 * token for it, or null when it can't.
 *
 * Every table that holds a player's data references auth.users with on delete
 * cascade, so deleting the login wipes everything the last demo did. Only an
 * account carrying app_metadata.demo is ever deleted: that mark is set here,
 * and only the service-role key can write it, so a mistyped DEMO_LINK email can
 * never delete a real player.
 */
export async function rebuildDemoAccount(email: string): Promise<string | null> {
  const admin = createAdminClient()
  const fresh = {
    email,
    email_confirm: true,
    // judge opens every lock (lib/judge-server.ts); demo allows this rebuild.
    app_metadata: { judge: true, demo: true },
    // handle_new_user reads these, as it does for the sign-up form.
    user_metadata: { display_name: "Demo", privacy_accepted: "true" },
  }

  let created = await admin.auth.admin.createUser(fresh)
  if (created.error) {
    // Already there: find it, and replace it only if this code made it.
    const existing = await admin.auth.admin.generateLink({ type: "magiclink", email })
    const old = existing.data?.user
    if (!old || old.app_metadata?.demo !== true) return null
    const removed = await admin.auth.admin.deleteUser(old.id)
    if (removed.error) return null
    created = await admin.auth.admin.createUser(fresh)
  }
  const userId = created.data?.user?.id
  if (created.error || !userId) return null

  // Sample data. A failure here still signs in, to an emptier demo.
  const rows = demoAttempts(new Date()).map((a) => ({
    user_id: userId,
    scenario_id: a.scenarioId,
    pair: a.pair,
    timeframe: a.timeframe,
    difficulty: a.difficulty,
    decision: a.decision,
    correct: a.correct,
    xp_earned: a.xpEarned,
    created_at: a.createdAt,
  }))
  await admin.from("practice_attempts").insert(rows)
  // The /start quiz as if "Lewati" was chosen: the standard plan, no made-up answers.
  const onboarding: OnboardingRecord = { version: ONBOARDING_VERSION, answers: {}, skipped: true, completedAt: new Date().toISOString() }
  await admin.from("profiles").update({ onboarding }).eq("id", userId)
  await openAccount(userId)

  const link = await admin.auth.admin.generateLink({ type: "magiclink", email })
  return link.data?.properties?.hashed_token ?? null
}

/** Rebuilds the demo account, signs this browser in to it and opens the dashboard. */
export async function signInToFreshDemo(request: NextRequest, email: string) {
  const origin = request.nextUrl.origin
  const tokenHash = await rebuildDemoAccount(email)
  if (!tokenHash) return NextResponse.redirect(new URL("/login", origin))

  const supabase = await createClient()
  const { error } = await supabase.auth.verifyOtp({ type: "magiclink", token_hash: tokenHash })
  if (error) return NextResponse.redirect(new URL("/login", origin))

  // 303 so the restart button's POST becomes a GET of the dashboard.
  const response = NextResponse.redirect(new URL("/dashboard", origin), 303)
  response.headers.set("cache-control", "no-store")
  response.headers.set("referrer-policy", "no-referrer")
  return response
}
