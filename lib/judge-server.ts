import "server-only"
import { cache } from "react"
import { getCurrentUser } from "@/lib/auth"
import { isJudgeEmail, judgeEmailFor } from "@/lib/judge"

/** The judge account a link token signs into, or null (see lib/judge.ts). */
export function judgeAccountFor(token: string) {
  return judgeEmailFor(process.env.JUDGE_LINKS, token)
}

/**
 * Whether this player is a signed-in judge: every lock opens for them. Needs both
 * the mark the judge link puts on the account and the email still listed in
 * JUDGE_LINKS, so an account someone else made with a judge's email never
 * qualifies, and removing the variable ends it for everyone.
 */
export const isJudge = cache(async (userId: string) => {
  const user = await getCurrentUser()
  return user?.id === userId && user.judgeMarked && isJudgeEmail(process.env.JUDGE_LINKS, user.email)
})
