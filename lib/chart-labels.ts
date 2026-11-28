import type { Locale } from "@/lib/i18n/locale"

// Time-axis and period labels for the hand-rolled charts, in either
// language. Fixed UTC, so server and browser agree. Pure.

const MONTHS: Record<Locale, readonly string[]> = {
  id: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
}

/** "03 Mei 08:00" / "03 May 08:00". */
export function timeLabel(unixSeconds: number, locale: Locale) {
  const d = new Date(unixSeconds * 1000)
  const day = String(d.getUTCDate()).padStart(2, "0")
  const hh = String(d.getUTCHours()).padStart(2, "0")
  return `${day} ${MONTHS[locale][d.getUTCMonth()]} ${hh}:00`
}

/** "Mar 2021": the month a window starts in. */
export function periodLabel(unixSeconds: number, locale: Locale) {
  const d = new Date(unixSeconds * 1000)
  return `${MONTHS[locale][d.getUTCMonth()]} ${d.getUTCFullYear()}`
}
