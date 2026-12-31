"use client"

import { Clock, X } from "lucide-react"
import { useTranslations } from "next-intl"
import type { DeskQuote } from "@/components/akun-latihan/trading-desk"
import { price as fmtPrice, usd } from "@/lib/demo/format"
import { instrument } from "@/lib/demo/instruments"
import type { Side } from "@/lib/demo/money"
import type { TradeView } from "@/lib/demo/view"

/**
 * What floats at the top left of the fullscreen chart: the market's status,
 * SELL at the bid and BUY at the ask with the spread between them, and the
 * open position. SELL and BUY only open the order panel; nothing here places
 * an order. Taps between the boxes go through to the chart.
 */
export function FullHud({
  quote,
  open,
  countdown,
  opensIn,
  side,
  disabled,
  onSide,
  position,
  busy,
  onClose,
}: {
  quote: DeskQuote
  open: boolean
  /** The forming 15-minute candle's time left, mm:ss. */
  countdown: string | null
  opensIn: string | null
  side: Side | null
  disabled: boolean
  onSide: (side: Side) => void
  position: TradeView | null
  busy: boolean
  onClose: (id: string) => void
}) {
  const t = useTranslations("demo.ui.desk")
  const to = useTranslations("demo.ui.open")
  const { bid, ask } = quote
  const spread = bid !== null && ask !== null ? ((ask - bid) / instrument(quote.pair).pipSize).toFixed(1) : "—"

  const box = (s: Side, price: number | null) => (
    <button
      type="button"
      onClick={() => onSide(s)}
      disabled={disabled}
      aria-pressed={side === s}
      title={position ? t("closeFirst") : undefined}
      className={[
        "pointer-events-auto flex min-h-12 min-w-20 flex-col items-center justify-center rounded-lg border-[1.5px] bg-background/90 px-2.5 leading-tight transition-colors disabled:opacity-60",
        // Important: the global `* { border-color }` in globals.css is unlayered and beats the utilities.
        s === "buy" ? "border-success! text-success enabled:hover:bg-success/15" : "border-danger! text-danger enabled:hover:bg-danger/15",
        side === s ? "ring-2 ring-current" : "",
      ].join(" ")}
    >
      <span className="text-sm font-bold">{price === null ? "—" : fmtPrice(quote.pair, price)}</span>
      <span className="font-sans text-[11px] font-bold">{s.toUpperCase()}</span>
    </button>
  )

  return (
    <div className="flex flex-col items-start gap-1 text-xs">
      <p className="flex items-center gap-1.5 rounded-md bg-background/70 px-2 py-0.5 font-sans">
        <span aria-hidden="true" className={["h-2 w-2 rounded-full", open ? "bg-primary" : "bg-faint"].join(" ")} />
        <span className={open ? "font-semibold text-foreground" : "font-semibold"}>{open ? t("marketOpen") : t("marketClosed")}</span>
        {open && countdown && (
          <span className="inline-flex items-center gap-1 font-mono" title={t("closesIn", { time: countdown })}>
            <Clock className="h-3 w-3" aria-hidden="true" /> {countdown}
          </span>
        )}
        {!open && opensIn && <span>{t("opensIn", { time: opensIn })}</span>}
      </p>
      <div className="flex flex-wrap items-center gap-1.5">
        <div className="flex items-center gap-1.5">
          {box("sell", bid)}
          <span title={t("spreadPips", { pips: spread })} className="rounded-md bg-background/70 px-1.5 py-0.5 text-foreground">
            <span aria-hidden="true">{spread}</span>
            <span className="sr-only">{t("spreadPips", { pips: spread })}</span>
          </span>
          {box("buy", ask)}
        </div>
        {position && (
          <div className="pointer-events-auto flex min-h-12 items-center gap-2 rounded-lg border border-border bg-background/90 pl-2.5">
            <span className="font-semibold text-foreground">{position.pair}</span>
            <span className={["font-bold", position.side === "buy" ? "text-success" : "text-danger"].join(" ")}>{position.side.toUpperCase()}</span>
            <span className={["font-bold", position.pnl > 0 ? "text-success" : position.pnl < 0 ? "text-danger" : "text-foreground"].join(" ")}>
              {usd(position.pnl, { signed: true })}
            </span>
            <button
              type="button"
              disabled={busy}
              onClick={() => onClose(position.id)}
              className="flex min-h-11 items-center gap-1 rounded-lg px-2.5 font-sans font-semibold text-foreground hover:bg-muted disabled:opacity-60"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" /> {to("close")}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
