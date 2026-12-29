import "server-only"
import { LEVELS } from "@/lib/learn/content"
import type { ChartEx, Practice } from "@/lib/learn/detect"
import { practiceById, practiceFor } from "@/lib/learn/examples"
import type { Difficulty } from "@/lib/learn/practice-grade"
import type { Block, Text } from "@/lib/learn/types"

// Tebak Pattern questions, dealt one at a time by /api/belajar/latihan.
// Before the answer the browser gets only the candles up to the decision;
// the rest of the chart, the pattern's candles and the facts come with the
// answer. Rex's explanation is the lessons' own text for that pattern (its
// table and "Perhatikan" note), so practice never says anything the lesson
// doesn't.

export type PatternText = { name: Text; shape: Text; meaning: Text; watch: Text }

/** Each pattern's name and lesson text, read from the lessons by its example ids. */
const TEXT = (() => {
  const out = new Map<string, PatternText>()
  const prefix = { 2: "cs-", 4: "cp-" } as const
  const visit = (blocks: Block[]) => {
    for (const b of blocks) {
      if (b.kind !== "accordion") continue
      for (const it of b.items) {
        const ex = it.blocks.find((x) => x.kind === "example")
        const table = it.blocks.find((x) => x.kind === "table")
        const note = it.blocks.find((x) => x.kind === "callout")
        if (!ex || ex.kind !== "example" || !table || table.kind !== "table" || !note || note.kind !== "callout") continue
        const id = ex.ids[0]
        const level = id.startsWith(prefix[2]) ? 2 : id.startsWith(prefix[4]) ? 4 : null
        if (!level) continue
        const key = id.slice(3, -2)
        const row = (labels: string[]) => table.rows.find((r) => labels.includes(r[0].id))?.[1] ?? { id: "", en: "" }
        const strip = (t: Text): Text => ({ id: t.id.replace(/^Pola \d+: /, ""), en: t.en.replace(/^Pattern \d+: /, "") })
        out.set(`${level}:${key}`, {
          name: strip(it.title),
          shape: row(["Bentuk", "Ciri"]),
          meaning: level === 2 ? row(["Petunjuk"]) : row(["Jenis"]),
          watch: note.text,
        })
      }
    }
  }
  for (const level of LEVELS) for (const lesson of level.lessons) visit(lesson.blocks)
  return out
})()

export const patternText = (level: 2 | 4, pattern: string) => TEXT.get(`${level}:${pattern}`)

/** Every pattern name of a level, for the choices. */
export function patternNames(level: 2 | 4): { key: string; name: Text }[] {
  return [...TEXT.entries()].filter(([k]) => k.startsWith(`${level}:`)).map(([k, v]) => ({ key: k.slice(2), name: v.name }))
}

/** The chart as the player sees it before answering: candles up to the decision only. */
function visibleChart(q: Practice, difficulty: Difficulty): ChartEx {
  return {
    ...q.chart,
    bars: q.chart.bars.slice(0, q.visible),
    highlight: difficulty === "easy" ? [q.keys[0], q.keys[q.keys.length - 1]] : undefined,
    hlines: [],
    segments: [],
    points: [],
    zones: [],
    caption: { id: "", en: "" },
    title: { id: "", en: "" },
  }
}

/** Four names: the right one and three others, shuffled with Math.random (practice only). */
function choicesFor(q: Practice): { key: string; name: Text }[] {
  const all = patternNames(q.level)
  const right = all.find((c) => c.key === q.pattern)
  const others = all.filter((c) => c.key !== q.pattern).sort(() => Math.random() - 0.5).slice(0, 3)
  return [...(right ? [right] : []), ...others].sort(() => Math.random() - 0.5)
}

export function dealQuestion(level: 2 | 4, difficulty: Difficulty, seen: string[]) {
  const pool = practiceFor(level)
  const fresh = pool.filter((q) => !seen.includes(q.id) && patternText(level, q.pattern))
  const from = fresh.length ? fresh : pool
  const q = from[Math.floor(Math.random() * from.length)]
  return {
    id: q.id,
    level,
    difficulty,
    total: q.chart.bars.length,
    chart: visibleChart(q, difficulty),
    choices: choicesFor(q),
    /** How many candles the pattern is made of, for "Sedang". */
    keyCount: q.keys.length,
  }
}

export function revealQuestion(id: string) {
  const q = practiceById(id)
  if (!q) return null
  const text = patternText(q.level, q.pattern)
  if (!text) return null
  return { q, text }
}
