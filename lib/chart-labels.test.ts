import { describe, expect, it } from "vitest"
import { periodLabel, timeLabel } from "@/lib/chart-labels"

describe("chart labels", () => {
  it("formats months per language, in UTC", () => {
    // 2021-05-03 08:00 UTC
    const s = Date.UTC(2021, 4, 3, 8) / 1000
    expect(timeLabel(s, "id")).toBe("03 Mei 08:00")
    expect(timeLabel(s, "en")).toBe("03 May 08:00")
    expect(periodLabel(s, "id")).toBe("Mei 2021")
    expect(periodLabel(s, "en")).toBe("May 2021")
  })
})
