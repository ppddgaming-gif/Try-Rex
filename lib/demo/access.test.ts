import { describe, expect, it } from "vitest"
import { unlockFromPasses } from "@/lib/demo/access"

describe("unlocking Akun Latihan after the Belajar 101 exams of levels 1–3", () => {
  it.each([
    [[], 0, 1, false],
    [[1], 1, 2, false],
    [[1, 2], 2, 3, false],
    [[3], 1, 1, false],
    [[2, 3], 2, 1, false],
    [[1, 3], 2, 2, false],
    [[1, 2, 3], 3, null, true],
    [[3, 1, 2], 3, null, true],
    [[1, 2, 3, 4, 5, 6], 3, null, true],
    [[4, 5, 6], 0, 1, false],
    [[1, 1, 2], 2, 3, false],
    [[0, -1, 7], 0, 1, false],
  ])("passes %j → %s/3 on record, next %s, unlocked %s", (passes, passed, next, unlocked) => {
    const u = unlockFromPasses(passes)
    expect(u.passed).toBe(passed)
    expect(u.needed).toBe(3)
    expect(u.next).toBe(next)
    expect(u.unlocked).toBe(unlocked)
  })

  it("lists every required level, level 1 first", () => {
    expect(unlockFromPasses([2]).levels).toEqual([
      { level: 1, passed: false },
      { level: 2, passed: true },
      { level: 3, passed: false },
    ])
  })
})
