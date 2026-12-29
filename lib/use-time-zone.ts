"use client"

import { TZ_COOKIE, detectZone, parseZoneCookie, resolveZone, zoneCookieValue, type ZoneChoice } from "@/lib/timezone"

// The time-zone cookie from the browser's side: the browser is its only
// writer, since only the browser knows what "auto" means here.

const ONE_YEAR = 60 * 60 * 24 * 365

export function readZoneCookie() {
  const raw = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${TZ_COOKIE}=`))
    ?.slice(TZ_COOKIE.length + 1)
  return { raw: raw ?? null, parsed: parseZoneCookie(raw) }
}

/**
 * Writes the choice (auto stores the zone detected now) and returns the zone
 * the server will print in from the next request, or null when the browser
 * refused the cookie.
 */
export function writeZoneChoice(choice: ZoneChoice): string | null {
  const zone = resolveZone(choice, detectZone())
  const value = encodeURIComponent(zoneCookieValue(choice, zone))
  if (readZoneCookie().raw !== value) {
    const secure = location.protocol === "https:" ? "; secure" : ""
    document.cookie = `${TZ_COOKIE}=${value}; path=/; max-age=${ONE_YEAR}; samesite=lax${secure}`
  }
  return readZoneCookie().parsed?.zone === zone ? zone : null
}
