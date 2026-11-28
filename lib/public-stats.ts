import { createClient } from "@/lib/supabase/server"

export type PublicStats = { players: number }

/**
 * The landing page's counts, from `public_stats()` in
 * supabase/migrations/*_progress_sync.sql: confirmed accounts. (It also
 * returns `answers`, the old Trading Game count, which is no longer shown.)
 * Null when Supabase can't be reached, so the page shows no number rather
 * than a wrong one.
 */
export async function getPublicStats(): Promise<PublicStats | null> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.rpc("public_stats")
    if (error || !data) return null
    const { players } = data as Partial<PublicStats>
    if (typeof players !== "number") return null
    return { players }
  } catch {
    return null
  }
}
