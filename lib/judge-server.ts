import "server-only"
import { cache } from "react"
import { getCurrentUser } from "@/lib/auth"
import { isJudgeEmail, judgeEmailFor } from "@/lib/judge"

/** The judge account a link token signs into, or null (see lib/judge.ts). */
export function judgeAccountFor(token: string) {
  return judgeEmailFor(process.env.JUDGE_LINKS, token)
}

/** Whether this player is a signed-in judge: every lock opens for them. */
export const isJudge = cache(async (userId: string) => {
  const user = await getCurrentUser()
  return user?.id === userId && isJudgeEmail(process.env.JUDGE_LINKS, user.email)
})
