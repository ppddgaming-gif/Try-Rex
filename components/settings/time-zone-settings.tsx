"use client"

import { useMemo, useState, useSyncExternalStore } from "react"
import { useRouter } from "next/navigation"
import { ChevronDown, Clock } from "lucide-react"
import { useTimeZone, useTranslations } from "next-intl"
import { COMMON_ZONES, detectZone, zoneDisplay, zoneFullName, type ZoneChoice } from "@/lib/timezone"
import { writeZoneChoice } from "@/lib/use-time-zone"

const CITY: Record<(typeof COMMON_ZONES)[number], string> = {
  "Asia/Jakarta": "jakarta",
  "Asia/Makassar": "makassar",
  "Asia/Jayapura": "jayapura",
  "Asia/Singapore": "singapore",
  "Asia/Tokyo": "tokyo",
  "Australia/Sydney": "sydney",
  "Europe/London": "london",
  "America/New_York": "newYork",
  UTC: "utc",
}

const noop = () => () => {}

/** Every zone this browser knows, or none (the server, and browsers without supportedValuesOf). */
function allZones(): string[] {
  try {
    const list = (Intl as unknown as { supportedValuesOf?: (key: string) => string[] }).supportedValuesOf?.("timeZone")
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}
let zonesCache: string[] | null = null
const zonesSnapshot = () => (zonesCache ??= allZones())
const EMPTY: string[] = []

/**
 * Settings > Tampilan > Zona waktu: which clock the trading screen, the
 * journal and AI Evaluation print times in. Saved on this device (the
 * TRYREX_TZ cookie), then the page refreshes so server-rendered times follow.
 * A native select: hundreds of zones need the phone's own picker and
 * type-to-search, which a custom listbox would have to rebuild.
 */
export function TimeZoneSettings({ choice: initial }: { choice: ZoneChoice }) {
  const t = useTranslations("settings.timeZone")
  const router = useRouter()
  const shown = useTimeZone() ?? "Asia/Jakarta"
  const [choice, setChoice] = useState(initial)
  const [blocked, setBlocked] = useState(false)
  // Browser-only facts: null / empty while server rendering, so hydration matches.
  const detected = useSyncExternalStore(noop, detectZone, () => null)
  const zones = useSyncExternalStore(noop, zonesSnapshot, () => EMPTY)
  // Offsets as of now, for labels only; computed once per render of the list.
  const [now] = useState(() => Date.now())

  const others = useMemo(() => {
    const common = new Set<string>(COMMON_ZONES)
    const list = zones.filter((z) => !common.has(z))
    if (choice !== "auto" && !common.has(choice) && !list.includes(choice)) list.unshift(choice)
    return list.map((z) => ({ value: z, label: `${z.replaceAll("_", " ")} · ${zoneFullName(z, now)}` }))
  }, [zones, choice, now])

  function pick(next: ZoneChoice) {
    setChoice(next)
    const zone = writeZoneChoice(next)
    setBlocked(zone === null)
    if (zone !== null) router.refresh()
  }

  return (
    <div className="flex flex-col gap-3">
      <label className="sr-only" htmlFor="time-zone">
        {t("title")}
      </label>
      <div className="relative sm:max-w-md">
        <Clock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <select
          id="time-zone"
          value={choice}
          onChange={(e) => pick(e.target.value)}
          className="min-h-12 w-full appearance-none rounded-xl border border-border bg-card py-2 pl-9 pr-9 text-sm font-medium transition-colors hover:bg-muted"
        >
          <option value="auto">{detected ? t("autoDetected", { zone: `${detected.replaceAll("_", " ")} · ${zoneFullName(detected, now)}` }) : t("auto")}</option>
          <optgroup label={t("common")}>
            {COMMON_ZONES.map((z) => (
              <option key={z} value={z}>
                {t(`cities.${CITY[z]}`)} · {zoneFullName(z, now)}
              </option>
            ))}
          </optgroup>
          {others.length > 0 && (
            <optgroup label={t("all")}>
              {others.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </optgroup>
          )}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
      </div>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {blocked ? t("blocked") : t("current", { zone: zoneDisplay(shown, now) })}
      </p>
    </div>
  )
}
