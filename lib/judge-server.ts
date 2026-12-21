import "server-only"
import { cache } from "react"
import { getCurrentUser } from "@/lib/auth"
import { isJudgeEmail, judgeEmailFor } from "@/lib/judge"

/** The judge account a link token signs into, or null (see lib/judge.ts). */
export function judgeAccountFor(token: string) {
  return judgeEmailFor(process.env.JUDGE_LINKS, token)
}

/** The demo account a link token rebuilds and signs into, or null. DEMO_LINK has the same "token:email" format. */
export function demoAccountFor(token: string) {
  return judgeEmailFor(process.env.DEMO_LINK, token)
}

/** Whether an email is the demo account's (for the restart button, which has no token). */
export function isDemoEmail(email: string | undefined) {
  return isJudgeEmail(process.env.DEMO_LINK, email)
}

/** Judges and the demo account both get every lock open. */
const unlockedEmails = () => [process.env.JUDGE_LINKS, process.env.DEMO_LINK].filter(Boolean).join(",")

/**
 * Whether this player is a signed-in judge: every lock opens for them. Needs both
 * the mark the judge link puts on the account and the email still listed in
 * JUDGE_LINKS, so an account someone else made with a judge's email never
 * qualifies, and removing the variable ends it for everyone.
 */
export const isJudge = cache(async (userId: string) => {
  const user = await getCurrentUser()
  return user?.id === userId && user.judgeMarked && isJudgeEmail(unlockedEmails(), user.email)
})
