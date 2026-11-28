import "server-only"
import { cache } from "react"
import type { LevelId } from "@/lib/learn/types"
import { createAdminClient } from "@/lib/supabase/admin"
import { createClient } from "@/lib/supabase/server"

// Belajar 101 exam passes on the account (supabase/migrations/*_learn_exam_passes.sql),
// for the Akun Latihan unlock. Written by the exam route after it grades a
// passing paper; guests record nothing.

/**
 * Saves a pass for the signed-in player, if there is one. Never fails the
 * exam result: a missing table or a database error is logged and skipped.
 */
export async function recordExamPass(level: LevelId, correct: number) {
  try {
    const {
      data: { user },
    } = await (await createClient()).auth.getUser()
    if (!user) return
    const { error } = await createAdminClient().rpc("learn_record_exam_pass", { p_user: user.id, p_level: level, p_score: correct })
    if (error) console.error("Belajar: could not record the exam pass", error.message)
  } catch (e) {
    console.error("Belajar: could not record the exam pass", e)
  }
}

/** Levels whose exam this player has passed while signed in, read through their own session (RLS). */
export const examPassesOnRecord = cache(async (userId: string): Promise<LevelId[]> => {
  const supabase = await createClient()
  const { data, error } = await supabase.from("learn_exam_passes").select("level").eq("user_id", userId)
  if (error) return []
  return data.map((r) => Number(r.level) as LevelId)
})
