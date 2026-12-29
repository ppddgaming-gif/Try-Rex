import { describe, expect, it } from "vitest"
import {
  dateTime,
  dayTime,
  isWibOffset,
  isZone,
  offsetMinutes,
  parseChoice,
  parseZoneCookie,
  resolveZone,
  utcOffsetLabel,
  zoneCookieValue,
  zoneDisplay,
  zoneFullName,
  zoneName,
} from "@/lib/timezone"

const at = (iso: string) => Date.parse(iso) / 1000

describe("one moment, four zones", () => {
  // Wednesday 6 January 2027, 08:00 UTC.
  const t = at("2027-01-06T08:00:00Z")
  it.each([
    ["Asia/Jakarta", "Rab 15:00", "Wed 15:00"],
    ["Europe/London", "Rab 08:00", "Wed 08:00"],
    ["America/New_York", "Rab 03:00", "Wed 03:00"],
    ["Asia/Tokyo", "Rab 17:00", "Wed 17:00"],
  ])("%s", (zone, id, en) => {
    expect(dayTime(t, zone, "id")).toBe(id)
    expect(dayTime(t, zone, "en")).toBe(en)
  })
})

describe("labels", () => {
  it("can fall on another day than Jakarta's", () => {
    // Monday 07:00 in Jakarta is still Sunday 19:00 in New York.
    const t = at("2027-01-04T00:00:00Z")
    expect(dayTime(t, "Asia/Jakarta", "id")).toBe("Sen 07:00")
    expect(dayTime(t, "America/New_York", "en")).toBe("Sun 19:00")
  })

  it("handles half-hour zones", () => {
    const t = at("2027-01-06T08:00:00Z")
    expect(dayTime(t, "Asia/Kolkata", "en")).toBe("Wed 13:30")
    expect(zoneName("Asia/Kolkata", t * 1000)).toBe("UTC+5:30")
  })

  it("never carry a date or a year", () => {
    const zones = ["Asia/Jakarta", "Europe/London", "America/New_York", "Asia/Kolkata", "Pacific/Chatham", "UTC"]
    for (let t = at("2026-01-01T00:00:00Z"); t < at("2029-01-01T00:00:00Z"); t += 86_400 * 7 + 3_917) {
      for (const zone of zones) {
        expect(dayTime(t, zone, "id")).toMatch(/^(Sen|Sel|Rab|Kam|Jum|Sab|Min) \d{2}:\d{2}$/)
        expect(dayTime(t, zone, "en")).toMatch(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) \d{2}:\d{2}$/)
      }
    }
  })

  it("use the 24-hour clock", () => {
    expect(dayTime(at("2027-01-06T23:45:00Z"), "UTC", "en")).toBe("Wed 23:45")
    expect(dayTime(at("2027-01-07T00:05:00Z"), "UTC", "en")).toBe("Thu 00:05")
  })

  it("print full dates for the journal", () => {
    expect(dateTime(Date.parse("2027-01-06T08:00:00Z"), "Asia/Jakarta", "en")).toMatch(/Jan 6, 2027.*15:00/)
  })
})

describe("zone names", () => {
  const jan = Date.parse("2027-01-06T08:00:00Z")
  const jul = Date.parse("2027-07-06T08:00:00Z")
  it("are Indonesian where Indonesia has one", () => {
    expect(zoneName("Asia/Jakarta", jan)).toBe("WIB")
    expect(zoneName("Asia/Makassar", jan)).toBe("WITA")
    expect(zoneName("Asia/Jayapura", jan)).toBe("WIT")
    expect(zoneFullName("Asia/Jakarta", jan)).toBe("WIB (UTC+7)")
  })

  it("are UTC offsets elsewhere, for the date shown", () => {
    expect(zoneName("Europe/London", jan)).toBe("UTC")
    expect(zoneName("Europe/London", jul)).toBe("UTC+1")
    expect(zoneName("America/New_York", jan)).toBe("UTC-5")
    expect(zoneFullName("America/New_York", jul)).toBe("UTC-4")
    expect(utcOffsetLabel(-210)).toBe("UTC-3:30")
    expect(zoneDisplay("Europe/London", jan)).toBe("London (UTC)")
    expect(zoneDisplay("America/New_York", jul)).toBe("New York (UTC-4)")
    expect(zoneDisplay("Asia/Jakarta", jul)).toBe("WIB (UTC+7)")
    expect(zoneDisplay("UTC", jul)).toBe("UTC")
  })

  it("follow London's and New York's own summer-time dates", () => {
    // 2027: the US switches on 14 March, the UK on 28 March; back on 31 October (UK) and 7 November (US).
    expect(offsetMinutes("America/New_York", Date.parse("2027-03-14T06:59:00Z"))).toBe(-300)
    expect(offsetMinutes("America/New_York", Date.parse("2027-03-14T07:00:00Z"))).toBe(-240)
    expect(offsetMinutes("Europe/London", Date.parse("2027-03-20T12:00:00Z"))).toBe(0)
    expect(offsetMinutes("Europe/London", Date.parse("2027-03-28T00:59:00Z"))).toBe(0)
    expect(offsetMinutes("Europe/London", Date.parse("2027-03-28T01:00:00Z"))).toBe(60)
    expect(offsetMinutes("Europe/London", Date.parse("2027-10-31T00:59:00Z"))).toBe(60)
    expect(offsetMinutes("Europe/London", Date.parse("2027-10-31T01:00:00Z"))).toBe(0)
    expect(offsetMinutes("America/New_York", Date.parse("2027-11-03T12:00:00Z"))).toBe(-240)
    expect(offsetMinutes("America/New_York", Date.parse("2027-11-07T06:00:00Z"))).toBe(-300)
    // In the gap weeks New York is an hour closer to London than usual.
    const gap = at("2027-03-20T12:00:00Z")
    expect(dayTime(gap, "Europe/London", "en")).toBe("Sat 12:00")
    expect(dayTime(gap, "America/New_York", "en")).toBe("Sat 08:00")
  })

  it("know which zones run on UTC+7", () => {
    expect(isWibOffset("Asia/Jakarta", jan)).toBe(true)
    expect(isWibOffset("Asia/Bangkok", jan)).toBe(true)
    expect(isWibOffset("Asia/Makassar", jan)).toBe(false)
  })
})

describe("the choice and the cookie", () => {
  it("accepts IANA names and rejects the rest", () => {
    expect(isZone("Asia/Jakarta")).toBe(true)
    expect(isZone("Mars/Olympus")).toBe(false)
    expect(isZone("+7")).toBe(false)
    expect(isZone("")).toBe(false)
    expect(isZone(7)).toBe(false)
    expect(parseChoice("Europe/London")).toBe("Europe/London")
    expect(parseChoice("Mars/Olympus")).toBe("auto")
    expect(parseChoice(undefined)).toBe("auto")
    expect(resolveZone("auto", "Asia/Tokyo")).toBe("Asia/Tokyo")
    expect(resolveZone("Europe/London", "Asia/Tokyo")).toBe("Europe/London")
  })

  it("round-trips both kinds of choice", () => {
    expect(parseZoneCookie(zoneCookieValue("auto", "Asia/Makassar"))).toEqual({ choice: "auto", zone: "Asia/Makassar" })
    expect(parseZoneCookie(zoneCookieValue("America/New_York", "Asia/Jakarta"))).toEqual({ choice: "America/New_York", zone: "America/New_York" })
    expect(parseZoneCookie(encodeURIComponent("auto:Europe/London"))).toEqual({ choice: "auto", zone: "Europe/London" })
  })

  it("treats a broken cookie as no cookie", () => {
    for (const raw of [undefined, null, "", "auto", "auto:", "auto:Mars/Olympus", "Mars/Olympus", "%E0%A4%A", "+07:00", "x".repeat(200)]) {
      expect(parseZoneCookie(raw)).toBeNull()
    }
  })
})
