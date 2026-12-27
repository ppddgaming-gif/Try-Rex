import { ChevronDown, Database } from "lucide-react"
import { useTranslations } from "next-intl"
import { CLEAN_RANGES, LIVE_PAIRS } from "@/lib/live/config"

const POINTS = ["candles", "checked", "forming", "spread", "period"] as const

/**
 * Where the trading screen's prices come from, and which parts are not
 * recorded prices (the move inside a forming candle, the spread). The years
 * are the whole data set's, never the player's own period: that stays secret.
 */
export function DataNote() {
  const t = useTranslations("demo.ui.dataNote")
  const values = {
    pairs: LIVE_PAIRS.length,
    from: CLEAN_RANGES[0].from.slice(0, 4),
    to: CLEAN_RANGES[CLEAN_RANGES.length - 1].to.slice(0, 4),
  }
  return (
    <details className="group rounded-xl border border-border bg-card text-sm">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2.5 px-4 py-2.5 [&::-webkit-details-marker]:hidden">
        <Database className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <span className="flex-1">
          <span className="font-semibold">{t("title", values)}</span>{" "}
          <span className="text-muted-foreground">{t("more")}</span>
        </span>
        <ChevronDown
          className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <ul className="list-disc space-y-1.5 px-4 pb-4 pl-10 leading-relaxed text-muted-foreground">
        {POINTS.map((id) => (
          <li key={id}>{t(id, values)}</li>
        ))}
      </ul>
    </details>
  )
}
