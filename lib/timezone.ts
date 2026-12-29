import { INTL_LOCALE, type Locale } from "@/lib/i18n/locale"

// The player's time zone: which clock the app prints times in. A device
// preference, like the language: the TRYREX_TZ cookie, so server-rendered
// pages (Jurnal, Riwayat, AI Evaluation) can read it. The choice is "auto"
// (follow the browser) or an IANA name, never a number like +7, so summer
// time is always right. Only display: candles, market hours, the WIB day
// limits and journal months never depend on it. Pure and client-safe.

export const TZ_COOKIE = "TRYREX_TZ"

/** What the server uses before the browser has written the cookie. */
export const DEFAULT_ZONE = "Asia/Jakarta"

/** "auto" or an IANA zone name. */
export type ZoneChoice = string

/** The short list in Settings, in this order; the rest come from the browser. */
export const COMMON_ZONES = [
  "Asia/Jakarta",
  "Asia/Makassar",
  "Asia/Jayapura",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Australia/Sydney",
  "Europe/London",
  "America/New_York",
  "UTC",
] as const

/** Indonesia's own names; every other zone shows its UTC offset. */
const NAMES: Record<string, string> = {
  "Asia/Jakarta": "WIB",
  "Asia/Pontianak": "WIB",
  "Asia/Makassar": "WITA",
  "Asia/Jayapura": "WIT",
}

/** An IANA zone name Intl accepts (newer engines also take "+07:00": not a name, so not here). */
export function isZone(v: unknown): v is string {
  if (typeof v !== "string" || v.length > 64 || !/^[A-Za-z][A-Za-z0-9_+\-/]*$/.test(v)) return false
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: v })
    return true
  } catch {
    return false
  }
}

/** A stored choice, or "auto" when it isn't one. */
export const parseChoice = (v: unknown): ZoneChoice => (v === "auto" || isZone(v) ? v : "auto")

/** The browser's own zone, or the default when it reports none Intl knows. */
export function detectZone(): string {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    return isZone(zone) ? zone : DEFAULT_ZONE
  } catch {
    return DEFAULT_ZONE
  }
}

export const resolveZone = (choice: ZoneChoice, detected: string = detectZone()) => (choice === "auto" ? detected : choice)

/**
 * The cookie: "auto:<detected zone>" or the chosen zone. The detected zone
 * rides along so the server knows what "auto" means on this device.
 */
export const zoneCookieValue = (choice: ZoneChoice, detected: string) => (choice === "auto" ? `auto:${detected}` : choice)

/** The cookie read back: the choice and the zone to print in, or null when missing or broken. */
export function parseZoneCookie(raw: string | null | undefined): { choice: ZoneChoice; zone: string } | null {
  if (!raw) return null
  let value = raw
  try {
    value = decodeURIComponent(raw)
  } catch {
    return null
  }
  if (value.startsWith("auto:")) {
    const zone = value.slice(5)
    return isZone(zone) ? { choice: "auto", zone } : null
  }
  return isZone(value) ? { choice: value, zone: value } : null
}

// Formatters are slow to build: one per zone, language and shape.
const cache = new Map<string, Intl.DateTimeFormat>()
function formatter(locale: string, zone: string, kind: string, options: Intl.DateTimeFormatOptions) {
  const key = `${locale}|${zone}|${kind}`
  let f = cache.get(key)
  if (!f) {
    f = new Intl.DateTimeFormat(locale, { ...options, timeZone: zone })
    cache.set(key, f)
  }
  return f
}

const NUMERIC: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
  hourCycle: "h23",
}

/** Minutes the zone is ahead of UTC at `ms` (negative west of Greenwich). */
export function offsetMinutes(zone: string, ms: number) {
  const parts = formatter("en-US", zone, "offset", NUMERIC).formatToParts(new Date(ms))
  const n = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0)
  const local = Date.UTC(n("year"), n("month") - 1, n("day"), n("hour") % 24, n("minute"), n("second"))
  return Math.round((local - (ms - (((ms % 1000) + 1000) % 1000))) / 60_000)
}

/** "UTC+7", "UTC-5", "UTC+5:30", "UTC". */
export function utcOffsetLabel(minutes: number) {
  if (minutes === 0) return "UTC"
  const abs = Math.abs(minutes)
  const m = abs % 60
  return `UTC${minutes < 0 ? "-" : "+"}${Math.floor(abs / 60)}${m ? `:${String(m).padStart(2, "0")}` : ""}`
}

/** "WIB", or "UTC+1" for zones without an Indonesian name, as on the date `ms`. */
export const zoneName = (zone: string, ms: number) => NAMES[zone] ?? utcOffsetLabel(offsetMinutes(zone, ms))

/** "WIB (UTC+7)", or just "UTC+1". */
export function zoneFullName(zone: string, ms: number) {
  const offset = utcOffsetLabel(offsetMinutes(zone, ms))
  return NAMES[zone] ? `${NAMES[zone]} (${offset})` : offset
}

/**
 * "WIB (UTC+7)", "London (UTC)", "New York (UTC-5)": where the times come
 * from, for the trading screen's status row and Settings.
 */
export function zoneDisplay(zone: string, ms: number) {
  if (NAMES[zone] || zone === "UTC" || !zone.includes("/")) return zoneFullName(zone, ms)
  const city = zone.slice(zone.lastIndexOf("/") + 1).replaceAll("_", " ")
  return `${city} (${utcOffsetLabel(offsetMinutes(zone, ms))})`
}

/** The zone keeps UTC+7 at `ms`, the clock the journal's months and the daily limits run on. */
export const isWibOffset = (zone: string, ms: number) => offsetMinutes(zone, ms) === 7 * 60

/** The same, today: whether the "months are counted in WIB" note is needed. Server render only. */
export const isWibNow = (zone: string) => isWibOffset(zone, Date.now())

/**
 * "Sel 14:00" / "Tue 14:00": weekday and 24-hour time of real unix seconds
 * `real` in `zone`. Never a date or a year: the chart's labels must not hint
 * at the data's period.
 */
export function dayTime(real: number, zone: string, locale: Locale) {
  const parts = formatter(INTL_LOCALE[locale], zone, "daytime", { weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(
    new Date(real * 1000),
  )
  const v = (type: string) => parts.find((p) => p.type === type)?.value ?? ""
  return `${v("weekday").replace(/\.$/, "")} ${v("hour")}:${v("minute")}`
}

/** "12 Des 2026, 15.20": a full date and time in `zone`, for the journal. */
export const dateTime = (ms: number, zone: string, locale: Locale) =>
  formatter(INTL_LOCALE[locale], zone, "datetime", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(
    new Date(ms),
  )

/** "12 Des, 15.20": the same without the year. */
export const dayMonthTime = (ms: number, zone: string, locale: Locale) =>
  formatter(INTL_LOCALE[locale], zone, "daymonthtime", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(ms))

/** "12 Des 2026": a date in `zone`. */
export const dateOnly = (ms: number, zone: string, locale: Locale) =>
  formatter(INTL_LOCALE[locale], zone, "date", { day: "numeric", month: "short", year: "numeric" }).format(new Date(ms))
