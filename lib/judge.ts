// Judge links: one secret link per competition judge. Opening it signs the judge
// into their own judge account, where every lock is open (Akun Demo without the
// Trading Game sessions or the intro lesson, every Belajar 101 level).
//
// The links live only in the server env JUDGE_LINKS as "token:email,token:email".
// Delete the variable and both the links and the unlocks are gone. Pure, so it
// can be tested; lib/judge-server.ts reads the env.

/** Shorter tokens could be guessed, so they are ignored. */
export const MIN_TOKEN_LENGTH = 24

export function parseJudgeLinks(raw: string | undefined): Map<string, string> {
  const links = new Map<string, string>()
  for (const entry of (raw ?? "").split(",")) {
    const colon = entry.indexOf(":")
    if (colon < 0) continue
    const token = entry.slice(0, colon).trim()
    const email = entry.slice(colon + 1).trim().toLowerCase()
    if (token.length >= MIN_TOKEN_LENGTH && /^[^\s@]+@[^\s@]+$/.test(email)) links.set(token, email)
  }
  return links
}

/** Compares every character, so the time taken doesn't hint at how much of a guess was right. */
function sameText(a: string, b: string) {
  let diff = a.length ^ b.length
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0)
  return diff === 0
}

/** The judge account a link token signs into, or null. */
export function judgeEmailFor(raw: string | undefined, token: string): string | null {
  let found: string | null = null
  for (const [known, email] of parseJudgeLinks(raw)) if (sameText(known, token)) found = email
  return found
}

export function isJudgeEmail(raw: string | undefined, email: string | undefined): boolean {
  if (!email) return false
  const wanted = email.trim().toLowerCase()
  return [...parseJudgeLinks(raw).values()].includes(wanted)
}
