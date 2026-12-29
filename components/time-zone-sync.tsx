"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useTimeZone } from "next-intl"
import { readZoneCookie, writeZoneChoice } from "@/lib/use-time-zone"

const REFRESHED = "tryrex:tz-refreshed"

/**
 * Keeps the time-zone cookie in step with this browser. On the first visit
 * (no cookie yet) the server printed Jakarta times: once the cookie holds
 * another zone, the page refreshes, once per zone per tab, so a server that
 * somehow ignores the cookie can never cause a loop. A blocked cookie means
 * no refresh at all: the page simply stays on Jakarta. Renders nothing.
 */
export function TimeZoneSync() {
  const server = useTimeZone()
  const router = useRouter()

  useEffect(() => {
    const zone = writeZoneChoice(readZoneCookie().parsed?.choice ?? "auto")
    if (!zone || zone === server) return
    try {
      if (sessionStorage.getItem(REFRESHED) === zone) return
      sessionStorage.setItem(REFRESHED, zone)
    } catch {
      return
    }
    router.refresh()
  }, [server, router])

  return null
}
