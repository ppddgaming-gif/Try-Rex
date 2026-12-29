import { NextResponse } from "next/server"
import { dealQuestion, revealQuestion } from "@/lib/learn/practice"
import { decisionRight, parseDecision, parseDifficulty, tapsMatch } from "@/lib/learn/practice-grade"

/**
 * Tebak Pattern (practice, never scored, nothing saved).
 * POST { action: "next", level: 2 | 4, difficulty, seen } → a question: the
 * candles up to the decision and four names. No answer, no later candles.
 * POST { action: "answer", id, name?, taps?, decision? } → whether each part
 * was right, the pattern's candles, the facts the decision is judged on,
 * Rex's explanation from the lesson, and the full chart to play forward.
 * Open to guests, like Belajar 101.
 */
export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ error: "json" }, { status: 415 })
  }
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "json" }, { status: 400 })
  }

  if (body.action === "next") {
    const level = Number(body.level)
    if (level !== 2 && level !== 4) return NextResponse.json({ error: "level" }, { status: 400 })
    const seen = Array.isArray(body.seen) ? body.seen.filter((s): s is string => typeof s === "string").slice(-200) : []
    return NextResponse.json(dealQuestion(level, parseDifficulty(body.difficulty), seen))
  }

  if (body.action === "answer") {
    if (typeof body.id !== "string" || body.id.length > 60) return NextResponse.json({ error: "id" }, { status: 400 })
    const found = revealQuestion(body.id)
    if (!found) return NextResponse.json({ error: "id" }, { status: 404 })
    const { q, text } = found
    const taps = Array.isArray(body.taps) ? body.taps.filter((n): n is number => Number.isInteger(n) && n >= 0 && n < q.visible).slice(0, 20) : null
    const decision = parseDecision(body.decision)
    return NextResponse.json({
      pattern: q.pattern,
      name: text.name,
      nameRight: typeof body.name === "string" ? body.name === q.pattern : null,
      tapsRight: taps ? tapsMatch(taps, q.keys, q.level === 2 ? 0 : 2) : null,
      keys: q.keys,
      decision: q.answer,
      decisionRight: decision ? decisionRight(decision, q.answer) : null,
      dir: q.dir,
      facts: q.facts,
      stopPips: q.stopPips,
      roomPips: q.roomPips,
      worked: q.worked,
      visible: q.visible,
      text,
      chart: q.chart,
    })
  }

  return NextResponse.json({ error: "action" }, { status: 400 })
}
