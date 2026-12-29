import { describe, expect, it } from "vitest"
import { LESSONS, LEVELS } from "@/lib/learn/content"
import data from "@/lib/learn/examples.json"
import { SKETCHES } from "@/lib/learn/sketches"
import type { Block, Text } from "@/lib/learn/types"

// Content checks for Belajar 101: the lessons are data, so a typo in a slug,
// a citation or a quiz answer would otherwise only show up on the page.

/** Every Text inside a block, in order. */
function texts(b: Block): Text[] {
  switch (b.kind) {
    case "p":
    case "heading":
      return [b.text]
    case "points":
    case "steps":
      return [...(b.title ? [b.title] : []), ...b.items]
    case "callout":
      return [b.title, b.text]
    case "calc":
      return [b.title, ...b.lines, ...(b.note ? [b.note] : [])]
    case "table":
      return [...b.head, ...b.rows.flat(), ...(b.note ? [b.note] : [])]
    case "chart":
      return [b.caption]
    case "check":
      return b.items.flatMap((i) => [i.q, i.a])
    case "case":
      return b.items.flatMap((i) => [i.scenario, ...i.options, i.explain])
    case "related":
      return b.text ? [b.text] : []
    case "bars":
      return [b.title, ...b.rows.map((r) => r.label), ...(b.note ? [b.note] : [])]
    case "diagram":
    case "sketch":
    case "practice":
      return []
    case "example":
      return b.captions ?? []
    case "accordion":
      return b.items.flatMap((it) => [it.title, ...(it.summary ? [it.summary] : []), ...it.blocks.flatMap(texts)])
  }
}

const all = LESSONS.map((l) => ({ lesson: l, texts: [l.title, l.summary, ...(l.sourcesNote ? [l.sourcesNote] : []), ...l.blocks.flatMap(texts)] }))

describe("Belajar 101 content", () => {
  it("has unique slugs, each lesson in the level it says", () => {
    expect(new Set(LESSONS.map((l) => l.slug)).size).toBe(LESSONS.length)
    for (const level of LEVELS) for (const l of level.lessons) expect(l.level).toBe(level.id)
  })

  it("writes every text in both languages, or leaves it empty in both", () => {
    for (const { lesson, texts: ts } of all) {
      // An empty table corner is empty in both; anything else is written twice.
      for (const t of ts) expect(t.en.trim() === "", `${lesson.slug}: "${t.id.slice(0, 60)}"`).toBe(t.id.trim() === "")
    }
  })

  it("cites only sources the lesson lists, the same ones in both languages", () => {
    const cites = (s: string) => [...s.matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1]))
    for (const { lesson, texts: ts } of all) {
      for (const t of ts) {
        for (const n of cites(t.id)) expect(n, `${lesson.slug}: [${n}] in "${t.id.slice(0, 60)}"`).toBeLessThanOrEqual(lesson.sources.length)
        expect(cites(t.en), `${lesson.slug}: ${t.id.slice(0, 60)}`).toEqual(cites(t.id))
      }
    }
  })

  it("gives every case a real answer and two or more choices", () => {
    for (const l of LESSONS) {
      for (const b of l.blocks) {
        if (b.kind !== "case") continue
        for (const c of b.items) {
          expect(c.options.length, l.slug).toBeGreaterThanOrEqual(2)
          expect(c.options.length, l.slug).toBeLessThanOrEqual(4)
          expect(c.answer, l.slug).toBeGreaterThanOrEqual(0)
          expect(c.answer, l.slug).toBeLessThan(c.options.length)
        }
      }
    }
  })

  it("draws bars only from positive numbers", () => {
    for (const l of LESSONS) for (const b of l.blocks) if (b.kind === "bars") for (const r of b.rows) expect(r.value, l.slug).toBeGreaterThan(0)
  })
})

/** Every block, accordions opened. */
const flat = (bs: Block[]): Block[] => bs.flatMap((b) => (b.kind === "accordion" ? [b, ...b.items.flatMap((it) => flat(it.blocks))] : [b]))

describe("real examples and sketches", () => {
  const examples = (data as unknown as { examples: Record<string, { bars: unknown[]; caption: Text; title: Text }> }).examples
  it("uses only examples that were built, each with candles and a caption in both languages", () => {
    for (const l of LESSONS) {
      for (const b of flat(l.blocks)) {
        if (b.kind !== "example") continue
        for (const id of b.ids) {
          const ex = examples[id]
          expect(ex, `${l.slug}: ${id}`).toBeDefined()
          expect(ex.bars.length, id).toBeGreaterThan(5)
          expect(ex.title.id && ex.title.en, id).toBeTruthy()
        }
        if (b.captions) expect(b.captions.length, l.slug).toBe(b.ids.length)
      }
    }
  })
  it("uses only sketches that exist", () => {
    for (const l of LESSONS) for (const b of flat(l.blocks)) if (b.kind === "sketch") expect(SKETCHES[b.name], `${l.slug}: ${b.name}`).toBeDefined()
  })
  it("gives every related slug a lesson", () => {
    const slugs = new Set(LESSONS.map((l) => l.slug))
    for (const l of LESSONS) for (const b of flat(l.blocks)) if (b.kind === "related") for (const s of b.slugs) expect(slugs.has(s), `${l.slug} → ${s}`).toBe(true)
  })
})
