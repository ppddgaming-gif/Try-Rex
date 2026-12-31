"use client"

import { useCallback, useEffect, useEffectEvent, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { useLocale, useTimeZone, useTranslations } from "next-intl"
import {
  AlertTriangle,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpFromLine,
  ChartNoAxesGantt,
  ChevronDown,
  Clock,
  Eraser,
  GraduationCap,
  LoaderCircle,
  Maximize2,
  Minimize2,
  Minus,
  MousePointer2,
  Ruler,
  Slash,
  Spline,
  Square,
  Trash2,
  Undo2,
  X,
} from "lucide-react"
import { AccountPanel, StageCard } from "@/components/akun-latihan/account-panel"
import { FullHud } from "@/components/akun-latihan/full-hud"
import { FirstTradeGuide, type GuideProgress } from "@/components/akun-latihan/first-trade-guide"
import { DRAW_COLOR_VAR, INDICATOR_STYLE, LiveChart, takesColor, type ChartCandle, type ChartLevel, type Tool } from "@/components/akun-latihan/live-chart"
import { OpenTrades } from "@/components/akun-latihan/open-trades"
import { OrderPanel, quoteFor, sideStyle, type Draft, type Market } from "@/components/akun-latihan/order-panel"
import { usePostJson } from "@/components/akun-latihan/post-json"
import { RexTipCard, useTipQueue } from "@/components/akun-latihan/rex-tip"
import { ClosedTrades } from "@/components/akun-latihan/trade-result"
import { TutorialVideo } from "@/components/akun-latihan/tutorial-video"
import { Confetti } from "@/components/confetti"
import { Rex, RexArt } from "@/components/rex-mascot"
import { ACCOUNT, DISIPLIN } from "@/lib/demo/config"
import { price as fmtPrice, usd } from "@/lib/demo/format"
import { instrument } from "@/lib/demo/instruments"
import type { Side } from "@/lib/demo/money"
import type { ReviewAnswer } from "@/lib/demo/state"
import type { DemoView } from "@/lib/demo/view"
import { CHART, DRAWINGS, LIVE, LIVE_PAIRS, TIMEFRAMES, type LivePair, type Timeframe } from "@/lib/live/config"
import { DRAW_COLORS, shiftDrawing, type DrawColor, type Drawing } from "@/lib/live/drawings"
import { emptyPast, mergeChart, oldestTime, prependPast, rollPast, type Past } from "@/lib/live/history"
import { INDICATORS, seriesOf, type ChartIndicators, type Series, type SeriesId } from "@/lib/live/indicators"
import { toggleIndicator, useIndicators } from "@/lib/live/use-indicators"
import type { Locale } from "@/lib/i18n/locale"
import { addServerXp } from "@/lib/progress/use-progress"
import { dayTime, zoneDisplay } from "@/lib/timezone"
import { fromMarket, realAt, toMarket } from "@/lib/live/clock"

export type DeskChart = {
  digits: number
  step: number
  /** Real unix seconds the relative times are measured from. */
  anchor: number
  candles: ChartCandle[]
  forming: ChartCandle | null
  closesIn: number | null
  market: { open: boolean; opensIn: number | null }
  /** Computed on the server, one value per candle (closed, then forming). */
  indicators: ChartIndicators
}
export type DeskQuote = { pair: string; open: boolean; opensIn: number | null; bid: number | null; ask: number | null }
export type DeskState = { pair: LivePair; timeframe: Timeframe; chart: DeskChart | null; drawings: Drawing[]; quote: DeskQuote }

type ChartResponse = { pair: LivePair; timeframe: Timeframe; chart: DeskChart | null; drawings: Drawing[] | null; view: DemoView; quote: DeskQuote }
type HistoryResponse = { pair: LivePair; timeframe: Timeframe; anchor: number; candles: ChartCandle[]; indicators: ChartIndicators; done: boolean }

const chartKey = (pair: string, timeframe: string) => `${pair}|${timeframe}`

const TOOLS: { id: Tool; icon: React.ElementType }[] = [
  { id: "select", icon: MousePointer2 },
  { id: "position-buy", icon: ArrowUpFromLine },
  { id: "position-sell", icon: ArrowDownToLine },
  { id: "trendline", icon: Slash },
  { id: "rectangle", icon: Square },
  { id: "fib", icon: ChartNoAxesGantt },
  { id: "hline", icon: Minus },
  { id: "measure", icon: Ruler },
  { id: "path", icon: Spline },
]

const pad2 = (n: number) => String(n).padStart(2, "0")
const mmss = (s: number) => `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`

/**
 * The live trading screen. The chart runs on real time: it asks the server
 * for "now" every LIVE.POLL_MS while the tab is visible, and the server
 * replays the account first (SL/TP hit while away, the market close). BUY and
 * SELL only (waiting is not pressing a button); the fill price is the
 * server's. Drawings are kept relative to the anchor of the chart they were
 * loaded with and shifted to the current one for display.
 */
export function TradingDesk({
  view: initialView,
  initial,
  available,
  videoSeen,
  askRex,
}: {
  view: DemoView
  initial: DeskState
  /** Pairs whose data exists. */
  available: string[]
  videoSeen: boolean
  /** "Tanya Rex" on closed trades (an LLM key is set on the server). */
  askRex: boolean
}) {
  const t = useTranslations("demo.ui.desk")
  const td = useTranslations("demo")
  const postJson = usePostJson()
  // The desk plus the older candles kept in the browser (lib/live/history).
  const [desk, setDesk] = useState<DeskState & { past: Past }>(() => ({ ...initial, past: emptyPast(chartKey(initial.pair, initial.timeframe)) }))
  const [view, setView] = useState(initialView)
  // Drawings live in the frame of `base` (the anchor they were loaded with).
  const [base, setBase] = useState(initial.chart?.anchor ?? 0)
  const [loading, setLoading] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [tool, setTool] = useState<Tool>("select")
  const [selected, setSelected] = useState<string | null>(null)
  const [history, setHistory] = useState<Drawing[][]>([])
  const [confirmClear, setConfirmClear] = useState(false)
  // The colour new rectangles and retracements get; a selected one shows its own.
  const [drawColor, setDrawColor] = useState<DrawColor>("amber")
  // Fullscreen: the desk covers the window (and the screen, where the browser allows it).
  const [full, setFull] = useState(false)
  const screenFull = useRef(false)
  const [side, setSide] = useState<Side | null>(null)
  const [order, setOrder] = useState<Draft>({ lot: initialView.stage.fixedLot ?? ACCOUNT.MIN_LOT, slPips: null, tpPips: null, reasons: [] })
  const [stageUp, setStageUp] = useState<number | null>(null)
  const [graduated, setGraduated] = useState(false)
  // Seconds since the last answer, for the countdowns; advanced by a timer.
  const [elapsed, setElapsed] = useState(0)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pending = useRef<{ pair: LivePair; drawings: Drawing[]; anchor: number } | null>(null)
  const polling = useRef(false)
  const fetchingOlder = useRef(false)
  const [loadingOlder, setLoadingOlder] = useState(false)
  const tips = useTipQueue(initialView.tipsSeen)

  const chart = desk.chart
  const zone = useTimeZone() ?? "Asia/Jakarta"
  const locale = useLocale() as Locale
  const anchor = chart?.anchor ?? 0
  // A candle's real moment, printed in the player's zone (weekday and hour only).
  const timeLabel = useCallback((rel: number) => dayTime(realAt(anchor, rel), zone, locale), [anchor, zone, locale])
  // On the market clock: real anchors drift an hour apart across a summer-time switch.
  const shift = chart ? toMarket(chart.anchor) - toMarket(base) : 0
  const shown = useMemo(() => (shift ? desk.drawings.map((d) => shiftDrawing(d, -shift)) : desk.drawings), [desk.drawings, shift])
  const selectedDrawing = shown.find((d) => d.id === selected) ?? null
  const activeColor: DrawColor = selectedDrawing && takesColor(selectedDrawing.kind) ? (("color" in selectedDrawing && selectedDrawing.color) || "amber") : drawColor
  // Kept older candles, then the poll's window and the forming candle, with their indicators.
  const merged = useMemo(() => (chart ? mergeChart(desk.past, chart) : null), [chart, desk.past])
  const candles = useMemo(() => merged?.candles ?? [], [merged])
  const olderLeft = !desk.past.done && desk.past.bars.length + (chart?.candles.length ?? 0) < CHART.HISTORY_MAX
  const indicatorsOn = useIndicators()
  const indicators = useMemo(() => {
    const out: Partial<Record<SeriesId, Series>> = {}
    // Only a series that lines up with the candles is drawn.
    for (const id of indicatorsOn.flatMap(seriesOf)) if (merged?.indicators[id]?.length === candles.length) out[id] = merged.indicators[id]
    return out
  }, [indicatorsOn, merged, candles.length])
  const position = view.open[0] ?? null
  const bust = view.account.bust
  const quote = desk.quote
  const open = quote.open && quote.bid !== null
  const quotable = quote.ask !== null
  const pipSize = instrument(desk.pair).pipSize

  // Where SL and TP start: the recent average candle range, so a first SL sits outside ordinary noise.
  const recent = candles.slice(-DISIPLIN.SL_CLOSE_RANGE_CANDLES)
  const avgRange = recent.length ? recent.reduce((a, c) => a + c.h - c.l, 0) / recent.length : 0
  const suggestedPips = Math.max(5, Math.round(avgRange / pipSize))

  const market: Market | null =
    open && quote.bid !== null && quote.ask !== null ? { pair: desk.pair, price: quote.bid, ask: quote.ask, candlesLeft: Number.MAX_SAFE_INTEGER } : null

  const levels = useMemo<ChartLevel[]>(() => {
    if (!position || position.pair !== desk.pair) return []
    const out: ChartLevel[] = [{ kind: "entry", price: position.entry, label: `${position.side.toUpperCase()} · ${t("levelEntry")}` }]
    if (position.sl !== null) out.push({ kind: "sl", price: position.sl, label: "SL" })
    if (position.tp !== null) out.push({ kind: "tp", price: position.tp, label: "TP" })
    return out
  }, [position, desk.pair, t])

  /** A new view from the server: XP, tips, stage and graduation cards, closures while away. */
  function apply(next: DemoView) {
    setView(next)
    const closed: string[] = []
    for (const e of next.events) {
      if (e.kind === "xp") addServerXp(e.amount)
      if (e.kind === "stop_out") tips.trigger("stop-out")
      if (e.kind === "closed") {
        tips.trigger("disiplin-score")
        closed.push(t("closedWhileAway", { number: e.number, reason: td(`ui.exit.${e.reason}`) }))
      }
      if (e.kind === "opened" && e.revenge) tips.trigger("revenge-trading")
      if (e.kind === "stage_up") setStageUp(e.stage)
      if (e.kind === "graduated") setGraduated(true)
    }
    if (closed.length) setNotice(closed.join(" "))
  }

  function take(res: ChartResponse, withDrawings: boolean) {
    setDesk((d) => ({
      pair: res.pair,
      timeframe: res.timeframe,
      chart: res.chart,
      quote: res.quote,
      drawings: withDrawings && res.drawings ? res.drawings : d.drawings,
      // What the previous window left behind joins the kept candles; another chart starts over.
      past: rollPast(d.past, chartKey(res.pair, res.timeframe), d.chart, res.chart),
    }))
    if (withDrawings && res.chart) setBase(res.chart.anchor)
    setElapsed(0)
    apply(res.view)
  }

  async function load(pair: LivePair, timeframe: Timeframe) {
    if (pair === desk.pair && timeframe === desk.timeframe) return
    setLoading(true)
    setError(null)
    flushSave()
    const res = await postJson<ChartResponse>("/api/akun-latihan/chart", { pair, timeframe, drawings: true })
    setLoading(false)
    if (res.error) return setError(res.error)
    if (pair !== desk.pair) {
      // Another pair: its own drawings and its own undo history.
      setHistory([])
      setSelected(null)
      setSide(null)
    }
    take(res, true)
  }

  // Ask for "now" while the tab is visible; also right when the countdown runs out.
  const poll = useEffectEvent(async () => {
    if (polling.current || loading || document.visibilityState !== "visible") return
    polling.current = true
    const res = await postJson<ChartResponse>("/api/akun-latihan/chart", { pair: desk.pair, timeframe: desk.timeframe })
    polling.current = false
    if (res.error || res.pair !== desk.pair || res.timeframe !== desk.timeframe) return
    take(res, false)
  })
  useEffect(() => {
    const id = setInterval(() => void poll(), LIVE.POLL_MS)
    const onVisible = () => document.visibilityState === "visible" && void poll()
    document.addEventListener("visibilitychange", onVisible)
    return () => {
      clearInterval(id)
      document.removeEventListener("visibilitychange", onVisible)
    }
  }, [])
  /** The player panned back to the first candle: fetch the batch before it. */
  async function loadOlder() {
    if (!chart || !olderLeft || fetchingOlder.current) return
    const key = chartKey(desk.pair, desk.timeframe)
    const before = oldestTime(desk.past, chart)
    fetchingOlder.current = true
    setLoadingOlder(true)
    const res = await postJson<HistoryResponse>("/api/akun-latihan/chart/history", { pair: desk.pair, timeframe: desk.timeframe, before: fromMarket(before) })
    fetchingOlder.current = false
    setLoadingOlder(false)
    if (res.error) return setError(res.error)
    setDesk((d) => (d.chart ? { ...d, past: prependPast(d.past, key, d.chart, before, res) } : d))
  }

  const tick = useEffectEvent(() => {
    setElapsed((e) => e + 1)
    if (chart?.closesIn != null && chart.closesIn - elapsed <= 0) void poll()
  })
  useEffect(() => {
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const save = useCallback(
    (p: { pair: LivePair; drawings: Drawing[]; anchor: number }) => {
      void postJson("/api/akun-latihan/drawings", p).then((r) => r.error && setError(r.error))
    },
    [postJson],
  )

  function flushSave() {
    if (saveTimer.current) clearTimeout(saveTimer.current)
    if (pending.current) save(pending.current)
    pending.current = null
  }

  function schedule(drawings: Drawing[]) {
    pending.current = { pair: desk.pair, drawings, anchor: base }
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(flushSave, 600)
  }

  /** A change from the chart, in the displayed frame: back to the base frame, kept for undo, saved. */
  function commit(nextShown: Drawing[]) {
    const next = shift ? nextShown.map((d) => shiftDrawing(d, shift)) : nextShown
    setHistory((h) => [...h, desk.drawings].slice(-DRAWINGS.UNDO))
    setDesk((d) => ({ ...d, drawings: next }))
    schedule(next)
  }

  /** The chosen colour for what comes next, and for the selected rectangle or retracement. */
  function pickColor(c: DrawColor) {
    setDrawColor(c)
    const d = shown.find((x) => x.id === selected)
    if (!d || !takesColor(d.kind)) return
    const next = { ...d } as Extract<Drawing, { kind: "rectangle" | "fib" }>
    // Amber is the default, stored as no colour.
    if (c === "amber") delete next.color
    else next.color = c
    commit(shown.map((x) => (x.id === d.id ? next : x)))
  }

  async function enterFull() {
    setFull(true)
    // Also the real full screen where the browser has it (not iPhone Safari); the overlay works either way.
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
        screenFull.current = true
      }
    } catch {
      screenFull.current = false
    }
  }

  function exitFull() {
    setFull(false)
    if (screenFull.current && document.fullscreenElement) void document.exitFullscreen().catch(() => {})
    screenFull.current = false
  }

  // Leaving the browser's full screen (Escape, the system gesture) leaves the overlay too.
  useEffect(() => {
    const onChange = () => {
      if (!document.fullscreenElement && screenFull.current) {
        screenFull.current = false
        setFull(false)
      }
    }
    document.addEventListener("fullscreenchange", onChange)
    return () => document.removeEventListener("fullscreenchange", onChange)
  }, [])

  // The page behind the overlay doesn't scroll; Escape closes the overlay when the browser has no full screen.
  useEffect(() => {
    if (!full) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !screenFull.current) setFull(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [full])

  function undo() {
    const prev = history[history.length - 1]
    if (!prev) return
    setHistory((h) => h.slice(0, -1))
    setDesk((d) => ({ ...d, drawings: prev }))
    schedule(prev)
    if (selected && !prev.some((d) => d.id === selected)) setSelected(null)
  }

  function removeSelected() {
    if (!selected) return
    commit(shown.filter((d) => d.id !== selected))
    setSelected(null)
  }

  function clearAll() {
    if (desk.drawings.length > 0) commit([])
    setSelected(null)
    setConfirmClear(false)
  }

  // Save on the way out.
  useEffect(() => () => flushSave())

  // Delete removes the selected drawing; Ctrl/Cmd+Z undoes.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.closest("input, textarea, select, [contenteditable]")) return
      if ((e.key === "Delete" || e.key === "Backspace") && selected) {
        e.preventDefault()
        removeSelected()
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault()
        undo()
      } else if (!e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === "m") {
        // M toggles the measure tool.
        setTool((cur) => (cur === "measure" ? "select" : "measure"))
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })

  async function call(path: string, body: object) {
    setBusy(true)
    setError(null)
    const res = await postJson<{ view?: DemoView | null }>(`/api/akun-latihan/trade/${path}`, body)
    setBusy(false)
    if (res.view) apply(res.view)
    if (res.error) {
      setError(res.error)
      return false
    }
    return true
  }

  function changeDraft(d: Draft) {
    setOrder(d)
    if (side && market) {
      const { quote: q } = quoteFor(view, market, side, d, true)
      if (q.risk === "above" || q.risk === "danger") tips.trigger("risk-per-trade")
    }
  }

  function openPanel(s: Side) {
    setSide(s)
    if (side === null) {
      const fresh: Draft = { ...order, lot: view.stage.fixedLot ?? order.lot, slPips: order.slPips ?? suggestedPips, tpPips: order.tpPips ?? suggestedPips }
      setOrder(fresh)
      tips.trigger("stop-loss")
      if (market) {
        const { quote: q } = quoteFor(view, market, s, fresh, true)
        if (q.risk === "above" || q.risk === "danger") tips.trigger("risk-per-trade")
      }
    }
  }

  async function submit() {
    if (!side) return
    const ok = await call("order", {
      pair: desk.pair,
      side,
      lot: order.lot,
      slPips: order.slPips,
      tpPips: order.tpPips,
      reasons: order.reasons,
    })
    if (ok) {
      setSide(null)
      setOrder((o) => ({ ...o, reasons: [] }))
    }
  }

  const duration = (s: number) => {
    const d = Math.floor(s / 86_400)
    const h = Math.floor((s % 86_400) / 3600)
    const m = Math.floor((s % 3600) / 60)
    if (d > 0) return t("dur.days", { d, h })
    if (h > 0) return t("dur.hours", { h, m })
    return t("dur.minutes", { m: Math.max(1, m) })
  }
  const left = chart?.closesIn != null ? Math.max(0, chart.closesIn - elapsed) : null
  const opensIn = quote.opensIn != null ? Math.max(0, quote.opensIn - elapsed) : null

  const hasClosed = view.closed.length > 0
  const planned = side !== null && order.slPips !== null && order.tpPips !== null
  const guide: GuideProgress = {
    looked: desk.drawings.length > 0 || side !== null || position !== null || hasClosed,
    panelOpen: side !== null || position !== null || hasClosed,
    reasons: order.reasons.length > 0 || position !== null || hasClosed,
    levels: planned || position !== null || hasClosed,
    placed: position !== null || hasClosed,
    closed: hasClosed,
    reviewed: view.closed.some((c) => c.review !== null),
  }

  /** Fullscreen hides what isn't the chart or the order, still mounted so nothing typed in it is lost. */
  const rest = full ? "hidden" : "contents"
  const panelOpen = full && side !== null && !position
  const hud = full && (
    <FullHud
      quote={quote}
      open={open}
      countdown={left !== null ? mmss(left) : null}
      opensIn={opensIn !== null ? duration(opensIn) : null}
      side={side}
      disabled={!market || position !== null || busy || bust}
      onSide={openPanel}
      position={position}
      busy={busy}
      onClose={(id) => void call("close", { trade: id })}
    />
  )
  // Colours, for a rectangle or retracement being drawn or selected. Fullscreen floats them, so the chart keeps its height.
  const colorPicker = (takesColor(tool) || (selectedDrawing && takesColor(selectedDrawing.kind))) && (
    <div role="radiogroup" aria-label={t("color")} className={["flex items-center gap-0.5 rounded-xl bg-inset p-0.5", full ? "absolute right-[72px] top-2 z-10 flex-col border border-border lg:flex-row" : ""].join(" ")}>
      {DRAW_COLORS.map((c) => (
        <button
          key={c}
          type="button"
          role="radio"
          aria-checked={activeColor === c}
          onClick={() => pickColor(c)}
          aria-label={t(`colors.${c}`)}
          title={t(`colors.${c}`)}
          className={["flex h-11 w-11 items-center justify-center rounded-lg transition-colors", activeColor === c ? "bg-muted ring-1 ring-inset ring-foreground/40" : "hover:bg-muted"].join(" ")}
        >
          <span aria-hidden="true" className="h-4 w-4 rounded-full" style={{ background: DRAW_COLOR_VAR[c] }} />
        </button>
      ))}
    </div>
  )

  return (
    <div className="flex flex-col gap-4">
      <TutorialVideo seen={videoSeen} />

      <div
        className={
          // Fullscreen: a grid of toolbar, messages, and the chart with the order panel beside it. The
          // wrappers below become `contents`, so the same elements stay mounted (zoom, drawings, drafts).
          full
            ? "fixed inset-x-0 top-0 z-[45] grid h-dvh grid-cols-[minmax(0,1fr)_auto] grid-rows-[auto_auto_minmax(0,1fr)] overflow-hidden bg-background pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] pt-[env(safe-area-inset-top)]"
            : "flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start"
        }
      >
        <div className={full ? "contents" : "flex min-w-0 flex-col gap-4"}>
          <section aria-label={t("chartLabel")} className={full ? "contents" : "glass-card rounded-2xl p-3 sm:p-4"}>
            {/* Pair, timeframe and tools. Fullscreen: one row, scrolled sideways where it doesn't fit. */}
            <div className={full ? "col-span-full overflow-x-auto overscroll-x-contain border-b border-border [scrollbar-width:thin]" : undefined}>
            <div className={full ? "flex w-max min-w-full items-center gap-2 px-2 py-1" : "flex flex-wrap items-center gap-2"}>
              {/* A native select: the phone's own picker, like the time zone setting. */}
              <label className="sr-only" htmlFor="desk-pair">
                {t("pairs")}
              </label>
              <div className="relative">
                <select
                  id="desk-pair"
                  value={desk.pair}
                  disabled={loading}
                  onChange={(e) => load(e.target.value as LivePair, desk.timeframe)}
                  className={["min-h-11 appearance-none rounded-xl border border-primary bg-primary/15 py-2 pl-3 pr-9 font-mono text-sm font-semibold text-primary transition-colors disabled:opacity-60", full ? "w-[108px] overflow-hidden text-ellipsis" : ""].join(" ")}
                >
                  {LIVE_PAIRS.map((p) => (
                    <option key={p} value={p} disabled={!available.includes(p)}>
                      {p}
                      {position?.pair === p ? ` · ${t("openOn", { n: 1 })}` : ""}
                      {!available.includes(p) ? ` · ${t("noDataShort")}` : ""}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" aria-hidden="true" />
              </div>
              <div role="radiogroup" aria-label={t("timeframe")} className="flex gap-0.5 rounded-xl bg-inset p-0.5">
                {TIMEFRAMES.map((tf) => (
                  <button
                    key={tf}
                    type="button"
                    role="radio"
                    aria-checked={tf === desk.timeframe}
                    disabled={loading}
                    onClick={() => load(desk.pair, tf)}
                    className={[
                      "min-h-11 min-w-11 rounded-lg px-2 font-mono text-xs font-bold transition-colors",
                      tf === desk.timeframe ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                    ].join(" ")}
                  >
                    {tf}
                  </button>
                ))}
              </div>
              {loading && <LoaderCircle className="h-4 w-4 animate-spin text-muted-foreground" aria-label={t("loading")} />}

              <div role="toolbar" aria-label={t("tools")} className={["flex items-center gap-0.5 rounded-xl bg-inset p-0.5", full ? "ml-auto" : "flex-wrap sm:ml-auto"].join(" ")}>
                {TOOLS.map(({ id, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={tool === id}
                    onClick={() => setTool(id)}
                    aria-label={t(`tool.${id}`)}
                    title={t(`tool.${id}`)}
                    className={[
                      "flex h-11 w-11 items-center justify-center rounded-lg transition-colors",
                      tool === id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                    ].join(" ")}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </button>
                ))}
                <span aria-hidden="true" className="mx-0.5 h-6 w-px bg-border" />
                <button type="button" onClick={undo} disabled={history.length === 0} aria-label={t("undo")} title={t("undo")} className="flex h-11 w-11 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground disabled:opacity-35">
                  <Undo2 className="h-4 w-4" aria-hidden="true" />
                </button>
                <button type="button" onClick={removeSelected} disabled={!selected} aria-label={t("delete")} title={t("delete")} className="flex h-11 w-11 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground disabled:opacity-35">
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => setConfirmClear(true)} disabled={desk.drawings.length === 0} aria-label={t("clear")} title={t("clear")} className="flex h-11 w-11 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground disabled:opacity-35">
                  <Eraser className="h-4 w-4" aria-hidden="true" />
                </button>
                {!full && (
                  <>
                    <span aria-hidden="true" className="mx-0.5 h-6 w-px bg-border" />
                    <button
                      type="button"
                      onClick={() => void enterFull()}
                      aria-label={t("fullscreen")}
                      title={t("fullscreen")}
                      className="flex h-11 w-11 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground"
                    >
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>
              {/* Sticky: the way out stays in reach however far the row is scrolled (phones have no Escape). */}
              {full && (
                <button
                  type="button"
                  autoFocus
                  onClick={exitFull}
                  aria-label={t("exitFullscreen")}
                  title={t("exitFullscreen")}
                  className="sticky inset-x-0 z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary! bg-inset text-primary"
                >
                  <Minimize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              )}

              {!full && colorPicker}

              {/* Indicators: their own group after the drawing tools. */}
              <div role="group" aria-label={t("indicators")} className={["flex items-center gap-0.5 rounded-xl bg-inset p-0.5", full ? "ml-auto" : ""].join(" ")}>
                <span className={["px-1.5 text-[10px] font-semibold uppercase tracking-wide text-faint", full ? "max-2xl:hidden" : ""].join(" ")}>{t("indicators")}</span>
                <span aria-hidden="true" className={["mr-0.5 h-6 w-px bg-border", full ? "max-2xl:hidden" : ""].join(" ")} />
                {INDICATORS.map((id) => {
                  const on = indicatorsOn.includes(id)
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleIndicator(id)}
                      title={t(on ? "indicatorHide" : "indicatorShow", { name: INDICATOR_STYLE[id].label })}
                      className={[
                        "flex min-h-11 items-center gap-1.5 rounded-lg px-2 font-mono text-xs font-semibold transition-colors",
                        on ? "bg-muted text-foreground ring-1 ring-inset ring-primary" : "text-muted-foreground hover:text-foreground",
                      ].join(" ")}
                    >
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full border-2"
                        style={{ borderColor: INDICATOR_STYLE[id].color, background: on ? INDICATOR_STYLE[id].color : "transparent" }}
                      />
                      {INDICATOR_STYLE[id].label}
                    </button>
                  )
                })}
              </div>
            </div>
            </div>

            {/* Fullscreen: messages in short lines between the toolbar and the chart. */}
            <div className={full ? "col-span-full" : undefined}>
            {full && (error || notice || bust) && (
              <div className="flex flex-col gap-1 border-b border-border px-2 py-1 text-xs">
                {error && (
                  <p role="alert" className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="flex-1">{error}</span>
                    <DismissButton label={t("dismiss")} onClick={() => setError(null)} />
                  </p>
                )}
                {notice && (
                  <p role="status" className="flex items-center gap-2">
                    <Rex size={20} mood="thinking" className="shrink-0" />
                    <span className="flex-1">{notice}</span>
                    <DismissButton label={t("dismiss")} onClick={() => setNotice(null)} />
                  </p>
                )}
                {bust && (
                  <p className="flex items-center gap-2">
                    <span className="flex-1 font-semibold">{t("bustTitle", { n: view.account.number })}</span>
                    <Link href="/akun-latihan" className="flex min-h-11 items-center gap-1 font-semibold text-primary">
                      {t("seeReview")} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </p>
                )}
              </div>
            )}
            {confirmClear && (
              <div role="alertdialog" aria-label={t("clear")} className={["pop-in flex flex-wrap items-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-3 py-2 text-sm", full ? "m-1" : "mt-2"].join(" ")}>
                <span className="flex-1">{t("clearConfirm", { n: desk.drawings.length, pair: desk.pair })}</span>
                <button type="button" onClick={clearAll} className="btn btn-sm">
                  {t("clearYes")}
                </button>
                <button type="button" onClick={() => setConfirmClear(false)} className="btn btn-ghost btn-sm">
                  {t("cancel")}
                </button>
              </div>
            )}

            </div>

            {/* Market status and the forming candle's countdown (fullscreen: FullHud). */}
            <div className={full ? "hidden" : "mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs"} aria-live="polite">
              <span className={["inline-flex items-center gap-1.5 font-semibold", open ? "text-foreground" : "text-muted-foreground"].join(" ")}>
                <span aria-hidden="true" className={["h-2 w-2 rounded-full", open ? "bg-primary" : "bg-faint"].join(" ")} />
                {open ? t("marketOpen") : t("marketClosed")}
              </span>
              {open && left !== null && (
                <span className="inline-flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {t("closesIn", { time: mmss(left) })}
                </span>
              )}
              {!open && opensIn !== null && (
                <span className="text-muted-foreground">
                  {t("opensIn", { time: duration(opensIn) })}
                  {chart && quote.opensIn !== null && <> · {t("opensAt", { time: dayTime(chart.anchor + quote.opensIn, zone, locale) })}</>}
                </span>
              )}
              <Link href="/pengaturan#tampilan" className="-my-3 inline-flex min-h-11 items-center text-muted-foreground underline decoration-dotted underline-offset-2 hover:text-foreground">
                {t("zone", { zone: zoneDisplay(zone, (chart?.anchor ?? 0) * 1000) })}
              </Link>
              {quote.bid !== null && quote.ask !== null && (
                <span className="font-mono text-muted-foreground sm:ml-auto">
                  {t("bidAsk", { bid: fmtPrice(desk.pair, quote.bid), ask: fmtPrice(desk.pair, quote.ask) })}
                </span>
              )}
            </div>

            <div className={full ? "relative col-start-1 row-start-3 min-h-0 min-w-0" : "mt-2"}>
              {full && colorPicker}
              {chart && candles.length > 0 ? (
                <LiveChart
                  pair={desk.pair}
                  digits={chart.digits}
                  step={chart.step}
                  timeLabel={timeLabel}
                  candles={candles}
                  lead={desk.past.lead}
                  epoch={desk.past.gen}
                  older={loadingOlder ? "loading" : olderLeft ? "more" : "end"}
                  onNeedOlder={() => void loadOlder()}
                  levels={levels}
                  indicators={indicators}
                  drawings={shown}
                  tool={tool}
                  selected={selected}
                  onSelect={setSelected}
                  onCommit={commit}
                  onToolDone={() => setTool("select")}
                  drawColor={drawColor}
                  fill={full}
                  header={hud}
                />
              ) : (
                <>
                  {hud && <div className="absolute left-2 top-1 font-mono">{hud}</div>}
                  <p className={["flex items-center justify-center bg-inset text-sm text-muted-foreground", full ? "h-full" : "h-[320px] rounded-xl"].join(" ")}>{t("noData")}</p>
                </>
              )}
            </div>
            {!full && (
              <>
                <p className="mt-2 text-[11px] text-faint">{t("zoomHint")}</p>
                <p className="mt-1 text-[11px] text-faint">{t("liveNote")}</p>
                <p className="mt-1 text-[11px] text-faint">{t("toolsNote")}</p>
                {indicatorsOn.length > 0 && <p className="mt-1 text-[11px] text-faint">{t("indicatorsNote")}</p>}
              </>
            )}
          </section>

          <div className={rest}>
          {notice && (
            <p role="status" className="flex items-start gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm">
              <Rex size={28} mood="thinking" className="shrink-0" />
              <span className="flex-1">{notice}</span>
              <button type="button" onClick={() => setNotice(null)} className="btn btn-ghost btn-sm">
                {t("cancel")}
              </button>
            </p>
          )}

          {/* BUY and SELL only: waiting is not pressing a button. */}
          <section aria-label={t("orderLabel")} className="glass-card rounded-2xl p-3 sm:p-4">
            {error && (
              <p role="alert" className="mb-3 flex items-start gap-2 rounded-xl border border-primary/40 bg-primary/10 px-3 py-2 text-sm">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" /> {error}
              </p>
            )}
            {bust ? (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <RexArt size={56} mood="sad" className="shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{t("bustTitle", { n: view.account.number })}</p>
                  <p className="text-sm text-muted-foreground">
                    {t("bustBody", { balance: usd(view.account.figures.balance), stage: view.stage.current, line: usd(view.account.bustLine) })}
                  </p>
                </div>
                <Link href="/akun-latihan" className="btn btn-sm shrink-0">
                  {t("seeReview")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2">
                  {(["buy", "sell"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => openPanel(s)}
                      disabled={!market || position !== null || busy}
                      aria-pressed={side === s}
                      className="btn"
                      style={sideStyle(s)}
                    >
                      {s.toUpperCase()}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[11px] text-faint">
                  {position ? t("closeFirst") : t("noWait", { risk: DISIPLIN.MAX_RISK_PCT })}
                </p>
                <p className="mt-1 text-[11px] text-faint">{t("rulesNote")}</p>
              </>
            )}
          </section>

          {view.guide && <FirstTradeGuide progress={guide} />}

          <ClosedTrades
            trades={view.closed}
            pair={view.closed[0]?.pair ?? desk.pair}
            busy={busy}
            askRex={askRex}
            onReview={(id, answer: ReviewAnswer, note) => call("review", { trade: id, answer, note: note || null })}
          />
          </div>
        </div>

        {/* Fullscreen: only the order panel, at the right of the chart, or a sheet over it on phones. */}
        <div
          className={
            !full
              ? "flex flex-col gap-4"
              : panelOpen
                ? "absolute inset-x-0 bottom-0 z-20 flex max-h-[70dvh] flex-col gap-2 overflow-y-auto overscroll-contain rounded-t-2xl border-t border-border bg-background p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] md:static md:col-start-2 md:row-start-3 md:max-h-none md:w-[340px] md:rounded-none md:border-l md:border-t-0"
                : "hidden"
          }
        >
          <div className={rest}>
          {graduated && (
            <section className="glass-card relative overflow-hidden rounded-2xl border-primary/40 p-4">
              <Confetti />
              <div className="flex items-center gap-3">
                <RexArt size={52} mood="happy" className="shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="font-display font-bold">{t("graduatedTitle")}</p>
                  <p className="text-sm text-muted-foreground">{t("graduatedBody", { n: view.stage.current })}</p>
                </div>
              </div>
              <Link href="/akun-latihan/lulus" className="btn btn-sm mt-3 w-full">
                <GraduationCap className="h-4 w-4" aria-hidden="true" /> {t("summary")}
              </Link>
            </section>
          )}
          {stageUp !== null && (
            <section className="glass-card relative overflow-hidden rounded-2xl border-primary/40 p-4">
              <Confetti />
              <div className="flex items-center gap-3">
                <RexArt size={52} mood="happy" className="shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="font-display font-bold">{t("stageUpTitle", { n: stageUp })}</p>
                  <p className="text-sm text-muted-foreground">{t("stageUpBody")}</p>
                </div>
              </div>
            </section>
          )}
          </div>
          {/* Fullscreen: tips wait in the queue, so the order form is what opens. */}
          {!full && tips.current && <RexTipCard id={tips.current} onDismiss={tips.dismiss} />}

          {side && !position && (market && quotable ? (
            <OrderPanel
              view={view}
              market={market}
              requireSlTp
              side={side}
              draft={order}
              onSide={setSide}
              onDraft={changeDraft}
              onSubmit={submit}
              onCancel={() => setSide(null)}
              busy={busy}
              suggestedPips={suggestedPips}
            />
          ) : (
            <p className="glass-card flex items-center gap-2 rounded-2xl p-4 text-sm text-muted-foreground">
              <span className="flex-1">{quotable ? t("marketClosed") : t("costsMissing", { pair: desk.pair })}</span>
              {full && <DismissButton label={t("dismiss")} onClick={() => setSide(null)} />}
            </p>
          ))}

          <div className={rest}>
          {position && position.pair !== desk.pair && (
            <p className="glass-card flex flex-wrap items-center gap-2 rounded-2xl p-4 text-sm">
              <span className="flex-1">{t("positionOn", { pair: position.pair })}</span>
              <button type="button" onClick={() => load(position.pair as LivePair, desk.timeframe)} className="btn btn-ghost btn-sm">
                {t("showPair", { pair: position.pair })}
              </button>
            </p>
          )}
          {/* data-tour-busy: no guided tour starts over an open trade (components/tour/tour-dom.ts). */}
          <div data-tour-busy={position ? "" : undefined} className={rest}>
            <OpenTrades
              trades={view.open}
              pair={position?.pair ?? desk.pair}
              optional={false}
              busy={busy}
              suggestedPips={suggestedPips}
              onClose={(id) => void call("close", { trade: id })}
              onModify={(id, field, pips) => call("modify", { trade: id, field, pips })}
            />
          </div>
          <AccountPanel view={view} />
          <StageCard view={view} />
          </div>
        </div>
      </div>
    </div>
  )
}

function DismissButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label} className="-my-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground">
      <X className="h-4 w-4" aria-hidden="true" />
    </button>
  )
}
