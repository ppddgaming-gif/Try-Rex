import { describe, expect, it } from "vitest"
import { disiplinSamples, evaluationSamples, skillMeters, SKILLS, type SkillSample } from "@/lib/progress/skills"

const at = (i: number) => new Date(Date.UTC(2026, 10, 1, 0, i)).toISOString()
const many = (n: number, value: number, source: SkillSample["source"] = "demo", from = 0): SkillSample[] =>
  Array.from({ length: n }, (_, i) => ({ skill: "trend_reading", value, source, at: at(from + i) }))

describe("skillMeters", () => {
  it("stays null below the minimum, for every skill", () => {
    const m = skillMeters(many(SKILLS.MIN_SAMPLES - 1, 1))
    expect(m).toEqual({ trend_reading: null, entry_timing: null, risk_management: null, market_structure: null })
  })

  it.each([
    ["exactly the minimum", many(5, 1), 100, 5],
    ["a mean of whole and half answers", [...many(3, 1), ...many(3, 0.5, "demo", 10)], 75, 6],
    ["only the newest WINDOW count", [...many(20, 0, "demo", 0), ...many(20, 1, "asesmen", 100)], 100, 20],
    ["values outside 0..1 are clamped", [...many(4, 2), ...many(1, -1, "demo", 10)], 80, 5],
  ] as [string, SkillSample[], number, number][])("%s", (_name, samples, value, count) => {
    const meter = skillMeters(samples).trend_reading
    expect(meter?.value).toBe(value)
    expect(meter?.count).toBe(count)
  })

  it("counts the sources of the samples it used", () => {
    const meter = skillMeters([...many(3, 1, "ai"), ...many(2, 1, "asesmen", 10), ...many(1, 0, "demo", 20)]).trend_reading
    expect(meter?.sources).toEqual({ ai: 3, asesmen: 2, demo: 1 })
  })

  it("keeps the skills apart", () => {
    const risk: SkillSample[] = many(5, 0.4).map((s) => ({ ...s, skill: "risk_management" }))
    const m = skillMeters([...many(5, 1), ...risk])
    expect(m.trend_reading?.value).toBe(100)
    expect(m.risk_management?.value).toBe(40)
    expect(m.entry_timing).toBeNull()
  })
})

describe("disiplinSamples", () => {
  const all = { slAtEntry: true, riskWithinLimit: true, rewardRisk: true, slNotWidened: true, notRevenge: true }
  it.each([
    ["every check passed", all, [["risk_management", 1], ["entry_timing", 1]]],
    ["no SL and too much risk", { ...all, slAtEntry: false, riskWithinLimit: false }, [["risk_management", 0.5], ["entry_timing", 1]]],
    ["a revenge trade", { ...all, notRevenge: false }, [["risk_management", 1], ["entry_timing", 0]]],
    ["only some checks stored", { slAtEntry: false, rewardRisk: true }, [["risk_management", 0.5]]],
    ["no checks", null, []],
  ] as [string, Record<string, boolean> | null, [string, number][]][])("%s", (_name, checks, want) => {
    expect(disiplinSamples(checks).map((s) => [s.skill, s.value])).toEqual(want)
  })
})

describe("evaluationSamples", () => {
  it.each([
    [{ risk: 90, sl: 60, rr: 30, entry: 70 }, 0.6, 0.7],
    [{ risk: 100, sl: 100, rr: 100, entry: 0 }, 1, 0],
  ])("%o", (scores, risk, entry) => {
    expect(evaluationSamples(scores).map((s) => s.value)).toEqual([risk, entry])
  })
})
