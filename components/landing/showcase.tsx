import { ListChecks, Lock, LockOpen, PenLine } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { CandlestickChart } from "@/components/candlestick-chart"
import { candleX, frameOf, priceToY } from "@/lib/chart-geometry"
import { DISIPLIN } from "@/lib/demo/config"
import { CHECK_IDS } from "@/lib/demo/disiplin"
import type { Locale } from "@/lib/i18n/locale"
import { chartFor } from "@/lib/learn/charts"
import { LEVELS } from "@/lib/learn/content"
import { EXAM } from "@/lib/learn/exam/engine"

// Product shots for the landing page. Each one is built from the app's own
// data and code (real candles, the real levels and checks), so the pictures
// can't promise anything the app doesn't do.

/**
 * Soft amber glow panel that hosts app UI mockups. Built from the brand
 * tokens: green would read as a market signal, which the brand never is.
 */
export function GlowPanel({
  children,
  className = "",
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-border/60 p-6 sm:p-10 ${className}`}
      style={{
        backgroundImage:
          "radial-gradient(120% 120% at 20% 10%, color-mix(in srgb, var(--primary) 34%, transparent) 0%, color-mix(in srgb, var(--primary-dim) 26%, transparent) 38%, color-mix(in srgb, var(--card) 90%, transparent) 78%)",
      }}
    >
      <div className="relative flex items-center justify-center">{children}</div>
    </div>
  )
}

/** Mockup: Belajar 101's levels as a new player sees them: Level 1 open, the rest behind the exam before them. */
export function LevelsMockup() {
  const t = useTranslations("landing.showcase")
  const locale = useLocale() as Locale
  return (
    <div className="glass-card w-full max-w-md rounded-2xl p-4 sm:p-5">
      <ol className="flex flex-col gap-2">
        {LEVELS.map((level) => {
          const open = level.id === 1
          return (
            <li key={level.id} className="flex items-center gap-3 rounded-xl border border-border bg-inset px-3 py-2.5">
              <span
                className={[
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold",
                  open ? "bg-primary/15 text-primary ring-1 ring-primary/30" : "bg-muted text-muted-foreground",
                ].join(" ")}
              >
                {level.id}
              </span>
              <div className="min-w-0 flex-1">
                <p className={`truncate text-sm font-semibold ${open ? "" : "text-muted-foreground"}`}>{level.title[locale]}</p>
                <p className="font-mono text-[11px] text-faint">{t("levelLessons", { n: level.lessons.length })}</p>
              </div>
              {open ? (
                <LockOpen className="h-4 w-4 shrink-0 text-primary" aria-label={t("open")} />
              ) : (
                <Lock className="h-4 w-4 shrink-0 text-faint" aria-label={t("locked")} />
              )}
            </li>
          )
        })}
      </ol>
      <p className="mt-3 flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-3 py-2 text-xs font-semibold text-primary">
        <PenLine className="h-3.5 w-3.5" aria-hidden="true" /> {t("examChip", { q: EXAM.QUESTIONS, pass: EXAM.PASS })}
      </p>
    </div>
  )
}

/**
 * Mockup: Akun Demo. A real H4 chart with EMA 20 and EMA 50 (the trading
 * screen's own indicator code, via chartFor), and the Disiplin checks every
 * trade is scored on: rules, not results.
 */
export function DemoMockup() {
  const chart = chartFor("ema")
  const panel = chart.panels[0]
  const n = panel.candles.length
  const frame = frameOf(panel.candles, (chart.lines ?? []).flatMap((l) => l.values.filter((v): v is number => v !== null)))
  const t = useTranslations("landing.showcase")
  const tc = useTranslations("demo.checks")
  const overlay = (
    <g>
      {chart.lines?.map((line) => (
        <polyline
          key={line.id}
          points={line.values
            .map((v, i) => (v === null ? null : `${candleX(i, n).toFixed(1)},${priceToY(v, frame.min, frame.max).toFixed(1)}`))
            .filter(Boolean)
            .join(" ")}
          fill="none"
          stroke={`var(--ind-${line.id})`}
          strokeWidth={2.5}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </g>
  )
  return (
    <div className="glass-card w-full max-w-md rounded-2xl p-4 sm:p-5">
      <div className="flex items-center gap-2">
        <span className="rounded-md border border-border bg-muted/40 px-2 py-1 text-xs font-semibold">
          {chart.pair.slice(0, 3)}/{chart.pair.slice(3)}
        </span>
        <span className="rounded-md border border-border bg-muted/40 px-2 py-1 text-xs font-semibold">{chart.timeframe}</span>
        <span className="ml-auto flex gap-3 font-mono text-[11px]">
          <span style={{ color: "var(--ind-ema20)" }}>EMA 20</span>
          <span style={{ color: "var(--ind-ema50)" }}>EMA 50</span>
        </span>
      </div>
      <div className="mt-3 h-[170px]">
        <CandlestickChart
          candles={panel.candles}
          min={frame.min}
          max={frame.max}
          priceTicks={[]}
          timeLabels={[]}
          digits={chart.digits}
          overlay={overlay}
        />
      </div>
      <p className="mt-3 text-xs font-semibold">{t("disiplinTitle", { n: CHECK_IDS.length })}</p>
      <ul className="mt-2 flex flex-col gap-1.5">
        {CHECK_IDS.map((id) => (
          <li key={id} className="flex items-center gap-2 rounded-lg bg-inset px-3 py-1.5 text-[11px] text-muted-foreground">
            <ListChecks className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            {tc(id, { max: DISIPLIN.MAX_RISK_PCT, min: DISIPLIN.MIN_REWARD_RISK })}
          </li>
        ))}
      </ul>
    </div>
  )
}
