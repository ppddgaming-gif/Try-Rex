"use client"

import { useEffect, useEffectEvent, useId, useLayoutEffect, useMemo, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import { ChevronsRight, History, LoaderCircle, ZoomIn, ZoomOut } from "lucide-react"
import { frameOf } from "@/lib/chart-geometry"
import { instrument } from "@/lib/demo/instruments"
import { CHART, DRAWINGS } from "@/lib/live/config"
import { FIB_LEVELS, fibPrice, positionStats, type DrawColor, type Drawing, type DrawingKind, type Point } from "@/lib/live/drawings"
import {
  PAD,
  RSI_PAD,
  clampView,
  hitTest,
  makeScale,
  moveDrawing,
  panView,
  seriesPath,
  timeTicks,
  zoomView,
  type ChartView,
  type Scale,
} from "@/lib/live/geometry"
import type { IndicatorId, Series, SeriesId } from "@/lib/live/indicators"
import { measure } from "@/lib/live/measure"
import { indexToTime, timeToIndex } from "@/lib/live/time"

/** A candle as the browser has it: `t` in seconds relative to now. */
export type ChartCandle = { t: number; o: number; h: number; l: number; c: number }

/** A level of the open position, drawn across the plot with its price on the axis. */
export type ChartLevel = { kind: "entry" | "sl" | "tp"; price: number; label: string }

/** "select", a drawing kind (positions come as buy and sell), or the measure tool, which draws nothing that is kept. */
export type Tool = "select" | Exclude<DrawingKind, "position"> | "position-buy" | "position-sell" | "measure"

/** Each indicator's colour token and label. EMAs share the price scale; RSI and MACD have their own panels. */
export const INDICATOR_STYLE: Record<IndicatorId, { color: string; label: string }> = {
  ema20: { color: "var(--ind-ema20)", label: "EMA 20" },
  ema50: { color: "var(--ind-ema50)", label: "EMA 50" },
  rsi14: { color: "var(--ind-rsi)", label: "RSI 14" },
  macd: { color: "var(--ind-macd)", label: "MACD" },
}

/** A drawing colour's token. Green and red are the player's own marks for zones they read as buying or selling. */
export const DRAW_COLOR_VAR: Record<DrawColor, string> = {
  amber: "var(--primary)",
  green: "var(--success)",
  red: "var(--danger)",
  blue: "var(--wait)",
}

/** The kinds that take a colour. */
export const takesColor = (kind: string): kind is "rectangle" | "fib" => kind === "rectangle" || kind === "fib"

/** The RSI panel's guide lines. */
const RSI_LEVELS = [70, 50, 30] as const

type Props = {
  pair: string
  digits: number
  step: number
  /**
   * Weekday and hour of a candle time (seconds relative to now), never a
   * date. The caller picks the clock: the player's zone on the trading
   * screen, UTC in Asesmen.
   */
  timeLabel: (relative: number) => string
  /** Closed candles, then the forming one last (its close is the current price). */
  candles: ChartCandle[]
  /** Candles added at the front by history fetches so far: the view shifts by each new batch to stay put. */
  lead?: number
  /** Changes when the candles start over (the clock jumped): the view resets. */
  epoch?: number
  /** Whether older candles can still be fetched, are on their way, or have run out. */
  older?: "more" | "loading" | "end"
  /** The view reached the first candles: fetch the batch before them. */
  onNeedOlder?: () => void
  /** The open position's entry, SL and TP; placed with the candles' own scale. */
  levels?: ChartLevel[]
  /** The indicators switched on, one value per candle (aligned with `candles`). */
  indicators?: Partial<Record<SeriesId, Series>>
  drawings: Drawing[]
  tool: Tool
  selected: string | null
  onSelect: (id: string | null) => void
  /** A finished change: the new list (for undo and saving). */
  onCommit: (next: Drawing[]) => void
  /** The tool finished a drawing; the desk goes back to "select". */
  onToolDone: () => void
  /** A vertical line at time `t` (relative, like the candles), labelled: the assessment's Start. */
  marker?: { t: number; label: string }
  /** The position tool's starting SL/TP distance, in average candle ranges. */
  positionSize?: number
  /** The colour new rectangles and retracements get. */
  drawColor?: DrawColor
  /** Fullscreen: chart and panels fill the parent's height instead of their fixed ones, MACD above RSI. */
  fill?: boolean
  /** Fullscreen: what floats at the chart's top left, above the readout. */
  header?: React.ReactNode
}

type Draft =
  | { mode: "create"; kind: "trendline" | "rectangle" | "fib"; a: Point; b: Point; moved: boolean }
  | { mode: "path"; points: Point[] }
  | { mode: "drag"; id: string; handle: string; from: Point; original: Drawing; current: Drawing }
  /** A measurement: follows the pointer until `done`, then stays until the next press, Escape or a tool change. */
  | { mode: "measure"; a: Point; b: Point; done: boolean }

const TOL_MOUSE = 6
const TOL_TOUCH = 14
const HANDLE_R = 6

let uid = 0
const newId = () => `d${Date.now().toString(36)}${(uid++).toString(36)}`

/**
 * The trading chart: candles, axes, a crosshair with weekday/hour only, and
 * the drawing tools. One scale (lib/live/geometry makeScale) places candles
 * and every drawing. Drawings are (time, price), so they stay put when the
 * timeframe changes. They are a thinking aid: nothing here scores or advises.
 */
export function LiveChart({
  pair,
  digits,
  step,
  timeLabel,
  candles,
  lead = 0,
  epoch = 0,
  older = "end",
  onNeedOlder,
  levels = [],
  indicators = {},
  drawings,
  tool,
  selected,
  onSelect,
  onCommit,
  onToolDone,
  marker,
  positionSize = 1.5,
  drawColor = "amber",
  fill = false,
  header,
}: Props) {
  const t = useTranslations("demo.ui.desk")
  const root = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const clipId = useId()
  const [size, setSize] = useState({ w: 0, h: 0 })
  // Chart and panels together: what the panels share out when they fill.
  const [total, setTotal] = useState(0)
  const [draft, setDraft] = useState<Draft | null>(null)
  // A new tool or chart drops an unfinished drawing (reset during render, React's pattern for this).
  const defaultView: ChartView = { span: CHART.DEFAULT_VISIBLE + CHART.RIGHT_SLOTS, offset: null }
  const [view, setView] = useState<ChartView>(defaultView)
  const chartKey = `${pair}|${step}|${epoch}`
  const [viewFor, setViewFor] = useState(chartKey)
  if (viewFor !== chartKey) {
    setViewFor(chartKey)
    setView(defaultView)
  }
  // Older candles arrived at the front: every index moved up by as many, so a
  // held place in history moves with them and stays on screen.
  const [leadSeen, setLeadSeen] = useState(lead)
  if (leadSeen !== lead) {
    setLeadSeen(lead)
    const added = lead - leadSeen
    setView((v) => (added > 0 && v.offset !== null ? { ...v, offset: v.offset + added } : v))
  }
  const draftKey = `${tool}|${pair}|${step}`
  const [draftFor, setDraftFor] = useState(draftKey)
  if (draftFor !== draftKey) {
    setDraftFor(draftKey)
    setDraft(null)
  }
  const [hover, setHover] = useState<{ x: number; y: number } | null>(null)
  const lastTap = useRef<{ at: number; x: number; y: number } | null>(null)
  const touch = useRef(false)

  useLayoutEffect(() => {
    if (!box.current || !root.current) return
    const ro = new ResizeObserver((entries) => {
      for (const { target, contentRect: r } of entries) {
        if (target === box.current) setSize({ w: r.width, h: r.height })
        else setTotal(r.height)
      }
    })
    ro.observe(box.current)
    ro.observe(root.current)
    return () => ro.disconnect()
  }, [])

  const times = useMemo(() => candles.map((c) => c.t), [candles])
  // The zoom/pan window, and the candles inside it (the price axis fits those).
  const limits = { min: CHART.MIN_VISIBLE, max: CHART.BARS + CHART.RIGHT_SLOTS, right: CHART.RIGHT_SLOTS }
  const win = clampView(view, candles.length, limits)
  const lo = Math.max(0, Math.floor(win.offset - 0.5))
  const hi = Math.min(candles.length - 1, Math.ceil(win.offset + win.span))
  const visible = useMemo(() => candles.slice(lo, hi + 1), [candles, lo, hi])
  const { ema20, ema50, rsi14, macd, macdSignal } = indicators
  // The price axis fits the EMA lines on screen too, so they are never cut off.
  const emaOnScreen = [ema20, ema50].flatMap((s) => (s ?? []).slice(lo, hi + 1).filter((v): v is number => v !== null))
  const frame = frameOf(visible.length ? visible : candles, [...levels.map((l) => l.price), ...emaOnScreen])
  const scale: Scale = makeScale(size.w || 1, size.h || 1, win.span, frame.min, frame.max, win.offset)
  // The RSI panel: same width, span and offset, so its x is the chart's x; y is 0–100.
  const rsiHeight = fill ? Math.round(total * CHART.FILL_PANEL_SHARE) : CHART.RSI_HEIGHT
  const macdHeight = fill ? rsiHeight : CHART.MACD_HEIGHT
  const rsiScale: Scale = makeScale(size.w || 1, rsiHeight, win.span, 0, 100, win.offset, RSI_PAD)
  // A pan in progress (one finger or the mouse on empty chart), and the fingers on the chart for a pinch.
  const pan = useRef<{ x: number; base: ChartView } | null>(null)
  const fingers = useRef(new Map<number, { x: number; y: number }>())
  const pinch = useRef<{ dist: number; base: ChartView; anchor: number } | null>(null)
  // A pan or pinch in progress started in the old indexes: move its base with the new candles.
  const leadRef = useRef(lead)
  useLayoutEffect(() => {
    const added = lead - leadRef.current
    leadRef.current = lead
    if (added <= 0) return
    const p = pan.current
    if (p && p.base.offset !== null) pan.current = { ...p, base: { ...p.base, offset: p.base.offset + added } }
    const q = pinch.current
    if (q) pinch.current = { ...q, anchor: q.anchor + added, base: q.base.offset !== null ? { ...q.base, offset: q.base.offset + added } : q.base }
  }, [lead])
  // Near the first candle: ask for the ones before it.
  const needOlder = useEffectEvent(() => onNeedOlder?.())
  const nearStart = win.offset <= CHART.HISTORY_TRIGGER
  useEffect(() => {
    if (nearStart && older === "more") needOlder()
  }, [nearStart, older, candles.length])

  const zoomBy = (factor: number, anchor: number) => setView((v) => zoomView(v, candles.length, limits, factor, anchor))
  const centre = () => win.offset + win.span / 2 - 0.5
  const pip = instrument(pair).pipSize

  const project = (pt: Point) => ({ x: scale.indexToX(timeToIndex(times, step, pt.t)), y: scale.priceToY(pt.p) })
  const toPoint = (x: number, y: number): Point => ({
    t: Math.round(indexToTime(times, step, scale.xToIndex(x)) / 60) * 60,
    p: Number(scale.yToPrice(y).toFixed(digits)),
  })

  // What's on screen: committed drawings, with the one being dragged replaced by its draft.
  const shown = draft?.mode === "drag" ? drawings.map((d) => (d.id === draft.id ? draft.current : d)) : drawings
  const selectedDrawing = shown.find((d) => d.id === selected) ?? null

  function local(e: React.PointerEvent | React.MouseEvent) {
    const r = box.current!.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  function finishPath(points: Point[]) {
    const clean = points.filter((p, i) => i === 0 || p.t !== points[i - 1].t || p.p !== points[i - 1].p)
    setDraft(null)
    if (clean.length >= 2) commitNew({ id: newId(), kind: "path", points: clean.slice(0, DRAWINGS.MAX_PATH_POINTS) })
    else onToolDone()
  }

  function commitNew(d: Drawing) {
    if (drawings.length >= DRAWINGS.MAX) return onToolDone()
    if (takesColor(d.kind) && drawColor !== "amber") d = { ...d, color: drawColor } as Drawing
    onCommit([...drawings, d])
    onSelect(d.id)
    onToolDone()
  }

  /** Which handle of the selected drawing sits under (x, y), if any. */
  function handleAt(x: number, y: number, tol: number): string | null {
    if (!selectedDrawing) return null
    for (const [name, h] of Object.entries(handlesOf(selectedDrawing))) {
      if (Math.hypot(h.x - x, h.y - y) <= tol + HANDLE_R) return name
    }
    return null
  }

  function handlesOf(d: Drawing): Record<string, { x: number; y: number }> {
    switch (d.kind) {
      case "trendline":
      case "rectangle":
      case "fib":
        return { a: project(d.a), b: project(d.b) }
      case "path":
        return Object.fromEntries(d.points.map((p, i) => [`p${i}`, project(p)]))
      case "hline":
        return {}
      case "position": {
        const a = project(d.a)
        const b = project(d.b)
        const mid = (a.x + b.x) / 2
        return { a, b: { x: b.x, y: a.y }, sl: { x: mid, y: scale.priceToY(d.sl) }, tp: { x: mid, y: scale.priceToY(d.tp) } }
      }
    }
  }

  function onPointerDown(e: React.PointerEvent) {
    touch.current = e.pointerType !== "mouse"
    const { x, y } = local(e)
    if (e.pointerType === "touch") {
      fingers.current.set(e.pointerId, { x, y })
      if (fingers.current.size === 2) {
        // A second finger: pinch to zoom, and drop whatever the first one started.
        const [a, b] = [...fingers.current.values()]
        pan.current = null
        setDraft(null)
        pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y) || 1, base: view, anchor: scale.xToIndex((a.x + b.x) / 2) }
        return
      }
    }
    if (x > scale.plotW) return
    try {
      // Keeps a drag going when the finger leaves the chart. Can throw for a pointer that isn't active.
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {}
    const tol = touch.current ? TOL_TOUCH : TOL_MOUSE
    const pt = toPoint(x, y)

    // A second tap close to the first, soon after: a double tap.
    const now = e.timeStamp
    const double = lastTap.current && now - lastTap.current.at < 350 && Math.hypot(lastTap.current.x - x, lastTap.current.y - y) < 24
    lastTap.current = { at: now, x, y }

    if (draft?.mode === "path") {
      if (double) return finishPath(draft.points.slice(0, -1))
      const points = [...draft.points.slice(0, -1), pt, pt]
      if (points.length - 1 >= DRAWINGS.MAX_PATH_POINTS) return finishPath(points.slice(0, -1))
      return setDraft({ mode: "path", points })
    }
    if (draft?.mode === "create") {
      // Tap-tap: the second tap places the second point.
      const done = { ...draft, b: pt }
      setDraft(null)
      return commitNew({ id: newId(), kind: done.kind, a: done.a, b: done.b })
    }
    if (draft?.mode === "measure" && !draft.done) {
      // Tap-tap: the second tap ends the measurement.
      return setDraft({ ...draft, b: pt, done: true })
    }

    switch (tool) {
      case "select": {
        const handle = handleAt(x, y, tol)
        if (handle && selectedDrawing) {
          return setDraft({ mode: "drag", id: selectedDrawing.id, handle, from: pt, original: selectedDrawing, current: selectedDrawing })
        }
        const id = hitTest(drawings, { x, y }, project, scale, tol)
        onSelect(id)
        if (id) {
          const d = drawings.find((x) => x.id === id)!
          setDraft({ mode: "drag", id, handle: "move", from: pt, original: d, current: d })
        } else {
          // Empty chart: drag to look at older candles.
          pan.current = { x, base: view }
        }
        return
      }
      case "trendline":
      case "rectangle":
      case "fib":
        return setDraft({ mode: "create", kind: tool, a: pt, b: pt, moved: false })
      case "path":
        return setDraft({ mode: "path", points: [pt, pt] })
      case "hline":
        return commitNew({ id: newId(), kind: "hline", p: pt.p })
      case "measure":
        // A new press replaces the last measurement. Never committed: nothing is saved or sent.
        return setDraft({ mode: "measure", a: pt, b: pt, done: false })
      case "position-buy":
      case "position-sell": {
        // Neutral starting size: equal distances to SL and TP, which the player then moves.
        const recent = candles.slice(-14)
        const range = recent.length ? recent.reduce((s, c) => s + c.h - c.l, 0) / recent.length : pt.p * 0.002
        const d = Number((range * positionSize).toFixed(digits))
        const buy = tool === "position-buy"
        return commitNew({
          id: newId(),
          kind: "position",
          side: buy ? "buy" : "sell",
          a: pt,
          b: { t: pt.t + 20 * step, p: pt.p },
          sl: Number((buy ? pt.p - d : pt.p + d).toFixed(digits)),
          tp: Number((buy ? pt.p + d : pt.p - d).toFixed(digits)),
        })
      }
    }
  }

  function onPointerMove(e: React.PointerEvent) {
    const { x, y } = local(e)
    if (fingers.current.has(e.pointerId)) fingers.current.set(e.pointerId, { x, y })
    if (pinch.current && fingers.current.size >= 2) {
      const [a, b] = [...fingers.current.values()]
      const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1
      const p = pinch.current
      setView(zoomView(p.base, candles.length, limits, p.dist / dist, p.anchor))
      return
    }
    if (pan.current) {
      const p = pan.current
      setView(panView(p.base, candles.length, limits, (x - p.x) / scale.slot))
      setHover(null)
      return
    }
    setHover(x <= scale.plotW && y <= scale.height - PAD.bottom ? { x, y } : null)
    if (!draft) return
    const pt = toPoint(x, y)
    if (draft.mode === "create") {
      const moved = draft.moved || Math.hypot(project(draft.a).x - x, project(draft.a).y - y) > 6
      return setDraft({ ...draft, b: pt, moved })
    }
    if (draft.mode === "path") return setDraft({ mode: "path", points: [...draft.points.slice(0, -1), pt] })
    if (draft.mode === "measure") {
      if (!draft.done) setDraft({ ...draft, b: pt })
      return
    }
    if (draft.mode === "drag") setDraft({ ...draft, current: dragged(draft, pt) })
  }

  function dragged(dr: Extract<Draft, { mode: "drag" }>, pt: Point): Drawing {
    const o = dr.original
    if (dr.handle === "move") return moveDrawing(o, pt.t - dr.from.t, pt.p - dr.from.p)
    switch (o.kind) {
      case "trendline":
      case "rectangle":
      case "fib":
        return dr.handle === "a" ? { ...o, a: pt } : { ...o, b: pt }
      case "path":
        return { ...o, points: o.points.map((p, i) => (`p${i}` === dr.handle ? pt : p)) }
      case "position": {
        const buy = o.side === "buy"
        if (dr.handle === "a") {
          // Entry moves; SL and TP keep their distances.
          const dp = pt.p - o.a.p
          return { ...o, a: pt, b: { t: Math.max(o.b.t, pt.t + step), p: pt.p }, sl: o.sl + dp, tp: o.tp + dp }
        }
        if (dr.handle === "b") return { ...o, b: { t: Math.max(pt.t, o.a.t + step), p: o.a.p } }
        // SL and TP can't cross to the other side of entry.
        const gap = pip
        if (dr.handle === "sl") return { ...o, sl: buy ? Math.min(pt.p, o.a.p - gap) : Math.max(pt.p, o.a.p + gap) }
        return { ...o, tp: buy ? Math.max(pt.p, o.a.p + gap) : Math.min(pt.p, o.a.p - gap) }
      }
      default:
        return o
    }
  }

  function endPointer(e: React.PointerEvent) {
    fingers.current.delete(e.pointerId)
    if (fingers.current.size < 2) pinch.current = null
    pan.current = null
  }

  function onPointerUp(e: React.PointerEvent) {
    endPointer(e)
    if (!draft) return
    if (draft.mode === "create") {
      // A drag made the line; a plain tap waits for the second tap.
      if (draft.moved) {
        setDraft(null)
        commitNew({ id: newId(), kind: draft.kind, a: draft.a, b: draft.b })
      }
      return
    }
    if (draft.mode === "measure") {
      // A drag ends it on release; a plain tap waits for the second tap.
      const { x, y } = local(e)
      const a = project(draft.a)
      if (!draft.done && Math.hypot(a.x - x, a.y - y) > 6) setDraft({ ...draft, done: true })
      return
    }
    if (draft.mode === "drag") {
      const changed = JSON.stringify(draft.current) !== JSON.stringify(draft.original)
      setDraft(null)
      if (changed) onCommit(drawings.map((d) => (d.id === draft.id ? round(draft.current, digits) : d)))
    }
  }

  const onWheel = useEffectEvent((e: WheelEvent) => {
    const r = box.current!.getBoundingClientRect()
    const x = e.clientX - r.left
    if (x > scale.plotW) return
    e.preventDefault()
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      setView((v) => panView(v, candles.length, limits, -e.deltaX / scale.slot))
    } else if (e.deltaY !== 0) {
      zoomBy(e.deltaY > 0 ? CHART.ZOOM_STEP : 1 / CHART.ZOOM_STEP, scale.xToIndex(x))
    }
  })
  useEffect(() => {
    const el = box.current
    if (!el) return
    const handler = (e: WheelEvent) => onWheel(e)
    el.addEventListener("wheel", handler, { passive: false })
    return () => el.removeEventListener("wheel", handler)
  }, [])

  // + and − zoom from the keyboard (not while typing).
  const onZoomKey = useEffectEvent((e: KeyboardEvent) => {
    const target = e.target as HTMLElement | null
    if (e.metaKey || e.ctrlKey || e.altKey || target?.closest("input, textarea, select, [contenteditable]")) return
    if (e.key === "+" || e.key === "=") zoomBy(1 / CHART.ZOOM_STEP, centre())
    else if (e.key === "-" || e.key === "_") zoomBy(CHART.ZOOM_STEP, centre())
  })
  useEffect(() => {
    const handler = (e: KeyboardEvent) => onZoomKey(e)
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])

  // Escape cancels a drawing in progress; Enter finishes a path.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!draft) return
      if (e.key === "Escape") {
        setDraft(null)
        onToolDone()
      } else if (e.key === "Enter" && draft.mode === "path") finishPath(draft.points.slice(0, -1))
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })


  // A label half off the plot is dropped rather than pushed onto its neighbour.
  const ticks = timeTicks(candles.length, scale.slot).filter((i) => i >= lo && i <= hi && scale.indexToX(i) >= 34 && scale.indexToX(i) <= scale.plotW - 34)
  const last = candles[candles.length - 1]
  const hoverIndex = hover ? Math.round(scale.xToIndex(hover.x)) : null
  const hoverCandle = hoverIndex !== null && hoverIndex >= 0 && hoverIndex < candles.length ? candles[hoverIndex] : null
  const readout = hoverCandle ?? last
  const readoutIndex = hoverCandle ? hoverIndex! : candles.length - 1
  const valueAt = (s: Series | undefined) => (s ? (s[readoutIndex] ?? null) : undefined)
  const rsiNow = valueAt(rsi14)
  const fmt = (v: number) => v.toFixed(digits)
  const tickFmt = (v: number) => v.toFixed(Math.max(0, digits - 1))
  const body = Math.max(1, scale.slot * 0.62)

  return (
    <div ref={root} className={fill ? "flex h-full flex-col" : undefined}>
    <div className={fill ? "relative min-h-0 flex-1" : "relative"}>
      <div
        ref={box}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={(e) => {
          endPointer(e)
          setDraft(null)
        }}
        onPointerLeave={() => setHover(null)}
        onDoubleClick={() => draft?.mode === "path" && finishPath(draft.points.slice(0, -1))}
        className={[
          "relative w-full touch-none select-none overflow-hidden",
          fill ? "h-full" : "h-[320px] sm:h-[420px] lg:h-[460px]",
          tool === "select" ? "cursor-default" : "cursor-crosshair",
        ].join(" ")}
      >
        {size.w > 0 && candles.length > 0 && (
          <svg width={size.w} height={size.h} className="block" role="img" aria-label={t("chartAria", { pair })}>
            {/* Grid and price axis */}
            {frame.priceTicks.map((p) => (
              <g key={p} opacity={last && Math.abs(scale.priceToY(p) - scale.priceToY(last.c)) < 14 ? 0 : 1}>
                <line x1={0} x2={scale.plotW} y1={scale.priceToY(p)} y2={scale.priceToY(p)} stroke="var(--border)" strokeOpacity={0.5} />
                <text x={scale.plotW + 6} y={scale.priceToY(p) + 4} fontSize={11} fill="var(--muted-foreground)" fontFamily="var(--font-mono)">
                  {tickFmt(p)}
                </text>
              </g>
            ))}
            <line x1={scale.plotW} x2={scale.plotW} y1={0} y2={size.h - PAD.bottom} stroke="var(--border)" />

            {/* Time axis: weekday and hour only, never a date. */}
            {ticks.map((i) => (
              <text
                key={i}
                x={scale.indexToX(i)}
                y={size.h - 7}
                textAnchor="middle"
                fontSize={11}
                fill="var(--muted-foreground)"
                fontFamily="var(--font-mono)"
              >
                {timeLabel(candles[i].t)}
              </text>
            ))}

            {/* Candles */}
            {candles.map((c, i) => {
              if (i < lo || i > hi) return null
              const x = scale.indexToX(i)
              const up = c.c >= c.o
              const color = up ? "var(--success)" : "var(--danger)"
              const y1 = scale.priceToY(Math.max(c.o, c.c))
              const y2 = scale.priceToY(Math.min(c.o, c.c))
              return (
                <g key={c.t}>
                  <line x1={x} x2={x} y1={scale.priceToY(c.h)} y2={scale.priceToY(c.l)} stroke={color} strokeWidth={1} />
                  <rect x={x - body / 2} y={y1} width={body} height={Math.max(1, y2 - y1)} fill={color} />
                </g>
              )
            })}

            {/* Last price */}
            {last && (
              <g>
                <line
                  x1={0}
                  x2={scale.plotW}
                  y1={scale.priceToY(last.c)}
                  y2={scale.priceToY(last.c)}
                  stroke="var(--foreground)"
                  strokeOpacity={0.35}
                  strokeDasharray="2 3"
                />
                <rect x={scale.plotW} y={scale.priceToY(last.c) - 9} width={PAD.right} height={18} fill="var(--foreground)" />
                <text x={scale.plotW + 6} y={scale.priceToY(last.c) + 4} fontSize={11} fill="var(--background)" fontFamily="var(--font-mono)">
                  {fmt(last.c)}
                </text>
              </g>
            )}

            <defs>
              <clipPath id={`plot-${clipId}`}>
                <rect x={0} y={0} width={scale.plotW} height={size.h - PAD.bottom} />
              </clipPath>
            </defs>

            {marker && (
              <g pointerEvents="none" clipPath={`url(#plot-${clipId})`}>
                <line
                  x1={scale.indexToX(timeToIndex(times, step, marker.t)) - scale.slot / 2}
                  x2={scale.indexToX(timeToIndex(times, step, marker.t)) - scale.slot / 2}
                  y1={0}
                  y2={size.h - PAD.bottom}
                  stroke="var(--primary)"
                  strokeDasharray="4 4"
                />
                <text x={scale.indexToX(timeToIndex(times, step, marker.t)) - scale.slot / 2 + 6} y={14} fontSize={10} fontWeight={700} letterSpacing={1} fill="var(--primary)">
                  {marker.label}
                </text>
              </g>
            )}

            {/* The open position: entry, SL and TP across the plot, prices on the axis. */}
            {levels.map((l) => {
              const y = scale.priceToY(l.price)
              return (
                <g key={`level-${l.kind}`} pointerEvents="none">
                  <line
                    x1={0}
                    x2={scale.plotW}
                    y1={y}
                    y2={y}
                    stroke={l.kind === "entry" ? "var(--foreground)" : "var(--primary)"}
                    strokeWidth={1.5}
                    strokeDasharray={l.kind === "sl" ? "5 4" : l.kind === "entry" ? "2 3" : undefined}
                  />
                  <text x={6} y={y - 5} fontSize={11} fontWeight={700} fill="var(--foreground)" fontFamily="var(--font-mono)">
                    {l.label}
                  </text>
                  <rect x={scale.plotW} y={y - 9} width={PAD.right} height={18} fill={l.kind === "entry" ? "var(--foreground)" : "var(--primary)"} />
                  <text x={scale.plotW + 6} y={y + 4} fontSize={11} fill={l.kind === "entry" ? "var(--background)" : "var(--primary-foreground)"} fontFamily="var(--font-mono)">
                    {l.price.toFixed(digits)}
                  </text>
                </g>
              )
            })}

            {/* Horizontal lines' prices, on the axis (outside the plot's clip). */}
            {shown.map(
              (d) =>
                d.kind === "hline" && (
                  <g key={`badge-${d.id}`}>
                    <rect x={scale.plotW} y={scale.priceToY(d.p) - 9} width={PAD.right} height={18} fill="var(--primary)" />
                    <text x={scale.plotW + 6} y={scale.priceToY(d.p) + 4} fontSize={11} fill="var(--primary-foreground)" fontFamily="var(--font-mono)">
                      {d.p.toFixed(digits)}
                    </text>
                  </g>
                ),
            )}

            {/* EMA lines, on the candles' own scale, under the drawings. */}
            <g clipPath={`url(#plot-${clipId})`} pointerEvents="none">
              {(["ema50", "ema20"] as const).map((id) => {
                const s = indicators[id]
                return s ? (
                  <path key={id} d={seriesPath(s, scale, lo, hi)} fill="none" stroke={INDICATOR_STYLE[id].color} strokeWidth={1.5} strokeLinejoin="round" />
                ) : null
              })}
            </g>

            {/* Drawings, kept inside the plot. */}
            <g clipPath={`url(#plot-${clipId})`}>
              {shown.map((d) => (
                <DrawingShape key={d.id} d={d} scale={scale} project={project} selected={d.id === selected} digits={digits} pip={pip} t={t} />
              ))}
              {draft?.mode === "create" && (
                <DrawingShape d={{ id: "draft", kind: draft.kind, a: draft.a, b: draft.b, ...(takesColor(draft.kind) ? { color: drawColor } : {}) } as Drawing} scale={scale} project={project} selected={false} digits={digits} pip={pip} t={t} />
              )}
              {draft?.mode === "path" && draft.points.length >= 2 && (
                <DrawingShape d={{ id: "draft", kind: "path", points: draft.points }} scale={scale} project={project} selected={false} digits={digits} pip={pip} t={t} />
              )}
              {draft?.mode === "measure" && (
                <MeasureShape a={draft.a} b={draft.b} scale={scale} project={project} m={measure(draft.a, draft.b, { pipSize: pip, step, times })} t={t} />
              )}
              {selectedDrawing &&
                Object.entries(handlesOf(selectedDrawing)).map(([name, h]) => (
                  <circle key={name} cx={h.x} cy={h.y} r={HANDLE_R} fill="var(--background)" stroke="var(--primary)" strokeWidth={2} />
                ))}
            </g>

            {/* Crosshair */}
            {hover && (
              <g pointerEvents="none">
                <line x1={hover.x} x2={hover.x} y1={0} y2={size.h - PAD.bottom} stroke="var(--muted-foreground)" strokeDasharray="3 3" />
                <line x1={0} x2={scale.plotW} y1={hover.y} y2={hover.y} stroke="var(--muted-foreground)" strokeDasharray="3 3" />
                <rect x={scale.plotW} y={hover.y - 9} width={PAD.right} height={18} fill="var(--inset)" stroke="var(--border)" />
                <text x={scale.plotW + 6} y={hover.y + 4} fontSize={11} fill="var(--foreground)" fontFamily="var(--font-mono)">
                  {fmt(scale.yToPrice(hover.y))}
                </text>
                <rect x={hover.x - 36} y={size.h - PAD.bottom} width={72} height={PAD.bottom} fill="var(--inset)" stroke="var(--border)" />
                <text x={hover.x} y={size.h - 7} textAnchor="middle" fontSize={11} fill="var(--foreground)" fontFamily="var(--font-mono)">
                  {timeLabel(indexToTime(times, step, Math.round(scale.xToIndex(hover.x))))}
                </text>
              </g>
            )}
          </svg>
        )}
      </div>

      {/* Zoom controls. "Back to latest" shows only while looking at older candles. */}
      <div className="absolute flex gap-1" style={{ right: PAD.right + 6, bottom: PAD.bottom + 6 }}>
        {!win.pinned && (
          <button
            type="button"
            onClick={() => setView((v) => ({ span: v.span, offset: null }))}
            className="glass-card glass-strong flex h-11 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold text-foreground"
          >
            <ChevronsRight className="h-4 w-4" aria-hidden="true" /> {t("toLatest")}
          </button>
        )}
        <button
          type="button"
          onClick={() => zoomBy(1 / CHART.ZOOM_STEP, centre())}
          disabled={win.span <= CHART.MIN_VISIBLE}
          aria-label={t("zoomIn")}
          title={t("zoomIn")}
          className="glass-card glass-strong flex h-11 w-11 items-center justify-center rounded-lg text-foreground disabled:opacity-40"
        >
          <ZoomIn className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => zoomBy(CHART.ZOOM_STEP, centre())}
          disabled={win.span >= Math.min(limits.max, candles.length + CHART.RIGHT_SLOTS)}
          aria-label={t("zoomOut")}
          title={t("zoomOut")}
          className="glass-card glass-strong flex h-11 w-11 items-center justify-center rounded-lg text-foreground disabled:opacity-40"
        >
          <ZoomOut className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Readout: the candle under the crosshair, or the last one. Weekday and hour only. */}
      {readout && (
        <div className="pointer-events-none absolute left-2 top-1 flex flex-col items-start gap-0.5 font-mono text-[11px] tabular-nums text-muted-foreground">
          {header}
          <p className="rounded-md bg-background/70 px-2 py-0.5">
            {timeLabel(readout.t)} · O {fmt(readout.o)} H {fmt(readout.h)} L {fmt(readout.l)} C {fmt(readout.c)}
          </p>
          {(ema20 || ema50) && (
            <p className="flex gap-3 rounded-md bg-background/70 px-2 py-0.5">
              {(["ema20", "ema50"] as const).map((id) => {
                const v = valueAt(indicators[id])
                return v === undefined ? null : (
                  <span key={id} style={{ color: INDICATOR_STYLE[id].color }}>
                    {INDICATOR_STYLE[id].label} {v === null ? "—" : fmt(v)}
                  </span>
                )
              })}
            </p>
          )}
        </div>
      )}
      {!draft && (older === "loading" || (older === "end" && win.offset < 1)) && (
        <p
          role="status"
          className="glass-card glass-strong pointer-events-none absolute left-2 flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground"
          style={{ bottom: PAD.bottom + 6 }}
        >
          {older === "loading" ? (
            <LoaderCircle className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <History className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {older === "loading" ? t("olderLoading") : t("olderEnd")}
        </p>
      )}
      {draft?.mode === "path" && (
        <button
          type="button"
          onClick={() => finishPath(draft.points.slice(0, -1))}
          className="btn btn-sm absolute bottom-8 left-2"
        >
          {t("finishPath")}
        </button>
      )}
      {draft?.mode === "create" && !draft.moved && (
        <p className="pointer-events-none absolute bottom-8 left-2 rounded-md bg-background/80 px-2 py-1 text-xs">{t("secondPoint")}</p>
      )}
    </div>

    {/* RSI 14 in its own panel: 0–100, guides at 30, 50 and 70, candles under the chart's. */}
    {rsi14 && size.w > 0 && (
      <div className={["relative mt-1 shrink-0 border-t border-border", fill ? "order-last" : ""].join(" ")} style={{ height: rsiHeight }}>
        <svg width={size.w} height={rsiHeight} className="block" role="img" aria-label={t("rsiAria", { pair })}>
          <defs>
            <clipPath id={`rsi-${clipId}`}>
              <rect x={0} y={0} width={rsiScale.plotW} height={rsiHeight} />
            </clipPath>
          </defs>
          <rect
            x={0}
            width={rsiScale.plotW}
            y={rsiScale.priceToY(70)}
            height={rsiScale.priceToY(30) - rsiScale.priceToY(70)}
            fill="var(--ind-rsi)"
            fillOpacity={0.06}
          />
          {RSI_LEVELS.map((v) => (
            <g key={v}>
              <line
                x1={0}
                x2={rsiScale.plotW}
                y1={rsiScale.priceToY(v)}
                y2={rsiScale.priceToY(v)}
                stroke="var(--muted-foreground)"
                strokeOpacity={v === 50 ? 0.3 : 0.55}
                strokeDasharray="3 4"
              />
              <text x={rsiScale.plotW + 6} y={rsiScale.priceToY(v) + 4} fontSize={11} fill="var(--muted-foreground)" fontFamily="var(--font-mono)">
                {v}
              </text>
            </g>
          ))}
          <line x1={rsiScale.plotW} x2={rsiScale.plotW} y1={0} y2={rsiHeight} stroke="var(--border)" />
          <path
            d={seriesPath(rsi14, rsiScale, lo, hi)}
            clipPath={`url(#rsi-${clipId})`}
            fill="none"
            stroke={INDICATOR_STYLE.rsi14.color}
            strokeWidth={1.5}
            strokeLinejoin="round"
          />
          {/* The latest value on the axis, like the last price. */}
          {rsi14[rsi14.length - 1] != null && (
            <g>
              <rect x={rsiScale.plotW} y={rsiScale.priceToY(rsi14[rsi14.length - 1]!) - 9} width={RSI_PAD.right} height={18} fill={INDICATOR_STYLE.rsi14.color} />
              <text x={rsiScale.plotW + 6} y={rsiScale.priceToY(rsi14[rsi14.length - 1]!) + 4} fontSize={11} fill="var(--background)" fontFamily="var(--font-mono)">
                {rsi14[rsi14.length - 1]!.toFixed(2)}
              </text>
            </g>
          )}
          {hover && <line x1={hover.x} x2={hover.x} y1={0} y2={rsiHeight} stroke="var(--muted-foreground)" strokeDasharray="3 3" pointerEvents="none" />}
        </svg>
        <p
          className="pointer-events-none absolute left-2 top-1 rounded-md bg-background/70 px-2 py-0.5 font-mono text-[11px] tabular-nums"
          style={{ color: INDICATOR_STYLE.rsi14.color }}
        >
          {INDICATOR_STYLE.rsi14.label} {rsiNow == null ? "—" : rsiNow.toFixed(2)}
        </p>
      </div>
    )}

    {macd && macdSignal && size.w > 0 && (
      <MacdPanel
        macd={macd}
        signal={macdSignal}
        width={size.w}
        height={macdHeight}
        span={win.span}
        offset={win.offset}
        lo={lo}
        hi={hi}
        hoverX={hover?.x ?? null}
        index={readoutIndex}
        digits={digits}
        clipId={clipId}
        aria={t("macdAria", { pair })}
        signalLabel={t("macdSignal")}
        histLabel={t("macdHist")}
      />
    )}
    </div>
  )
}

/**
 * MACD 12, 26, 9 in its own panel under the chart: the MACD and signal lines
 * and their difference as a histogram, around a zero line. Same width, span
 * and offset as the chart, so its x is the chart's x; y is symmetric around
 * zero and fits the values on screen. Neutral colours only: the histogram's
 * sign is shown by its side of the zero line, not by green and red.
 */
function MacdPanel({
  macd,
  signal,
  width,
  height: H,
  span,
  offset,
  lo,
  hi,
  hoverX,
  index,
  digits,
  clipId,
  aria,
  signalLabel,
  histLabel,
}: {
  macd: Series
  signal: Series
  width: number
  height: number
  span: number
  offset: number
  lo: number
  hi: number
  hoverX: number | null
  index: number
  digits: number
  clipId: string
  aria: string
  signalLabel: string
  histLabel: string
}) {
  const hist: Series = macd.map((v, i) => (v === null || signal[i] == null ? null : v - signal[i]!))
  let m = 0
  for (const s of [macd, signal, hist]) for (let i = Math.max(0, lo); i <= Math.min(s.length - 1, hi); i++) if (s[i] !== null) m = Math.max(m, Math.abs(s[i]!))
  // A flat or empty window still needs a range to draw in.
  if (!(m > 0)) m = 1
  const scale = makeScale(width, H, span, -m * 1.08, m * 1.08, offset, RSI_PAD)
  const zero = scale.priceToY(0)
  const bar = Math.max(1, scale.slot * 0.62)
  const last = macd[macd.length - 1]
  const at = (s: Series) => s[index] ?? null
  const fmt = (v: number | null) => (v === null ? "—" : v.toFixed(digits))
  const bars: React.ReactNode[] = []
  for (let i = Math.max(0, lo); i <= Math.min(hist.length - 1, hi); i++) {
    const h = hist[i]
    if (h === null) continue
    const y = scale.priceToY(h)
    bars.push(<rect key={i} x={scale.indexToX(i) - bar / 2} width={bar} y={Math.min(y, zero)} height={Math.max(0.5, Math.abs(y - zero))} fill="var(--ind-hist)" fillOpacity={h >= 0 ? 0.65 : 0.35} />)
  }
  return (
    <div className="relative mt-1 shrink-0 border-t border-border" style={{ height: H }}>
      <svg width={width} height={H} className="block" role="img" aria-label={aria}>
        <defs>
          <clipPath id={`macd-${clipId}`}>
            <rect x={0} y={0} width={scale.plotW} height={H} />
          </clipPath>
        </defs>
        <line x1={0} x2={scale.plotW} y1={zero} y2={zero} stroke="var(--muted-foreground)" strokeOpacity={0.45} strokeDasharray="3 4" />
        <text x={scale.plotW + 6} y={zero + 4} fontSize={11} fill="var(--muted-foreground)" fontFamily="var(--font-mono)">
          0
        </text>
        <line x1={scale.plotW} x2={scale.plotW} y1={0} y2={H} stroke="var(--border)" />
        <g clipPath={`url(#macd-${clipId})`} pointerEvents="none">
          {bars}
          <path d={seriesPath(signal, scale, lo, hi)} fill="none" stroke="var(--ind-signal)" strokeWidth={1.5} strokeLinejoin="round" />
          <path d={seriesPath(macd, scale, lo, hi)} fill="none" stroke="var(--ind-macd)" strokeWidth={1.5} strokeLinejoin="round" />
        </g>
        {/* The latest MACD value on the axis, like the last price. */}
        {last != null && (
          <g>
            <rect x={scale.plotW} y={scale.priceToY(last) - 9} width={RSI_PAD.right} height={18} fill="var(--ind-macd)" />
            <text x={scale.plotW + 6} y={scale.priceToY(last) + 4} fontSize={11} fill="var(--background)" fontFamily="var(--font-mono)">
              {last.toFixed(digits)}
            </text>
          </g>
        )}
        {hoverX !== null && <line x1={hoverX} x2={hoverX} y1={0} y2={H} stroke="var(--muted-foreground)" strokeDasharray="3 3" pointerEvents="none" />}
      </svg>
      <p className="pointer-events-none absolute left-2 top-1 flex flex-wrap gap-x-3 rounded-md bg-background/70 px-2 py-0.5 font-mono text-[11px] tabular-nums">
        <span style={{ color: "var(--ind-macd)" }}>MACD 12 26 9 {fmt(at(macd))}</span>
        <span style={{ color: "var(--ind-signal)" }}>
          {signalLabel} {fmt(at(signal))}
        </span>
        <span style={{ color: "var(--ind-hist)" }}>
          {histLabel} {fmt(at(hist))}
        </span>
      </p>
    </div>
  )
}

/** Prices back to the pair's precision after a drag. */
function round(d: Drawing, digits: number): Drawing {
  const r = (v: number) => Number(v.toFixed(digits))
  const rp = (p: Point): Point => ({ t: p.t, p: r(p.p) })
  switch (d.kind) {
    case "hline":
      return { ...d, p: r(d.p) }
    case "path":
      return { ...d, points: d.points.map(rp) }
    case "position":
      return { ...d, a: rp(d.a), b: rp(d.b), sl: r(d.sl), tp: r(d.tp) }
    default:
      return { ...d, a: rp(d.a), b: rp(d.b) }
  }
}

function DrawingShape({
  d,
  scale,
  project,
  selected,
  digits,
  pip,
  t,
}: {
  d: Drawing
  scale: Scale
  project: (p: Point) => { x: number; y: number }
  selected: boolean
  digits: number
  pip: number
  t: ReturnType<typeof useTranslations>
}) {
  const stroke = DRAW_COLOR_VAR[(takesColor(d.kind) && "color" in d && d.color) || "amber"]
  const width = selected ? 2.5 : 1.5
  switch (d.kind) {
    case "trendline": {
      const a = project(d.a)
      const b = project(d.b)
      return <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={stroke} strokeWidth={width} strokeLinecap="round" />
    }
    case "rectangle": {
      const a = project(d.a)
      const b = project(d.b)
      return (
        <rect
          x={Math.min(a.x, b.x)}
          y={Math.min(a.y, b.y)}
          width={Math.abs(b.x - a.x)}
          height={Math.abs(b.y - a.y)}
          fill={stroke}
          fillOpacity={0.1}
          stroke={stroke}
          strokeWidth={width}
        />
      )
    }
    case "fib": {
      const a = project(d.a)
      const b = project(d.b)
      const x1 = Math.min(a.x, b.x)
      const x2 = Math.max(a.x, b.x)
      // Every level placed with the candles' own priceToY, labelled with its ratio and price.
      const ys = FIB_LEVELS.map((level) => ({ level, price: fibPrice(d, level), y: scale.priceToY(fibPrice(d, level)) }))
      return (
        <g>
          {ys.slice(1).map((l, i) => (
            <rect key={`band-${l.level}`} x={x1} width={Math.max(1, x2 - x1)} y={Math.min(l.y, ys[i].y)} height={Math.abs(l.y - ys[i].y)} fill={stroke} fillOpacity={i % 2 ? 0.05 : 0.1} />
          ))}
          <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={stroke} strokeWidth={1} strokeDasharray="4 3" />
          {ys.map((l) => (
            <g key={l.level}>
              <line x1={x1} x2={x2} y1={l.y} y2={l.y} stroke={stroke} strokeWidth={l.level === 0 || l.level === 1 ? width : 1} />
              <text x={x1 + 4} y={l.y - 3} fontSize={11} fill="var(--foreground)" fontFamily="var(--font-mono)">
                {l.level} ({l.price.toFixed(digits)})
              </text>
            </g>
          ))}
        </g>
      )
    }
    case "hline": {
      const y = scale.priceToY(d.p)
      return <line x1={0} x2={scale.plotW} y1={y} y2={y} stroke={stroke} strokeWidth={width} />
    }
    case "path": {
      const pts = d.points.map(project)
      return (
        <polyline
          points={pts.map((p) => `${p.x},${p.y}`).join(" ")}
          fill="none"
          stroke={stroke}
          strokeWidth={width}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      )
    }
    case "position": {
      const a = project(d.a)
      const b = project(d.b)
      const x = Math.min(a.x, b.x)
      const w = Math.max(2, Math.abs(b.x - a.x))
      const ySl = scale.priceToY(d.sl)
      const yTp = scale.priceToY(d.tp)
      const { rr } = positionStats(d)
      const pips = (v: number) => (Math.abs(v - d.a.p) / pip).toFixed(1)
      const label = (y: number, text: string, below: boolean) => (
        <text x={x + 6} y={below ? y + 14 : y - 5} fontSize={11} fill="var(--foreground)" fontFamily="var(--font-mono)">
          {text}
        </text>
      )
      return (
        <g>
          {/* Target zone brighter, risk zone fainter: both amber, the tool isn't a market signal. */}
          <rect x={x} y={Math.min(a.y, yTp)} width={w} height={Math.abs(yTp - a.y)} fill="var(--primary)" fillOpacity={0.22} />
          <rect x={x} y={Math.min(a.y, ySl)} width={w} height={Math.abs(ySl - a.y)} fill="var(--primary)" fillOpacity={0.08} stroke={stroke} strokeDasharray="4 3" strokeWidth={1} />
          <line x1={x} x2={x + w} y1={a.y} y2={a.y} stroke="var(--foreground)" strokeWidth={width} />
          <line x1={x} x2={x + w} y1={yTp} y2={yTp} stroke={stroke} strokeWidth={width} />
          <line x1={x} x2={x + w} y1={ySl} y2={ySl} stroke={stroke} strokeWidth={width} strokeDasharray="4 3" />
          {label(yTp, t("posTp", { price: d.tp.toFixed(digits), pips: pips(d.tp) }), d.side === "sell")}
          {label(ySl, t("posSl", { price: d.sl.toFixed(digits), pips: pips(d.sl) }), d.side === "buy")}
          <text
            x={x + 6}
            y={a.y + (d.side === "buy" ? 14 : -5)}
            fontSize={11}
            fontWeight={700}
            fill={d.side === "buy" ? "var(--success)" : "var(--danger)"}
            fontFamily="var(--font-mono)"
          >
            {d.side.toUpperCase()} · {t("posRr", { rr: rr === null ? "—" : rr.toFixed(2) })}
          </text>
        </g>
      )
    }
  }
}

const signed = (v: number, decimals: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(decimals)}`

/** "2d 4h", "3h 15m", "45m": the two largest units, through the catalogue. */
function durationLabel(seconds: number, t: ReturnType<typeof useTranslations>) {
  const total = Math.round(seconds / 60)
  const days = Math.floor(total / 1440)
  const hours = Math.floor((total % 1440) / 60)
  const minutes = total % 60
  const parts = days
    ? [t("measure.days", { n: days }), hours ? t("measure.hours", { n: hours }) : null]
    : hours
      ? [t("measure.hours", { n: hours }), minutes ? t("measure.minutes", { n: minutes }) : null]
      : [t("measure.minutes", { n: minutes })]
  return parts.filter(Boolean).join(" ")
}

/** The measure tool: a box from a to b in the direction's colour, and its numbers beside b. */
function MeasureShape({
  a,
  b,
  scale,
  project,
  m,
  t,
}: {
  a: Point
  b: Point
  scale: Scale
  project: (p: Point) => { x: number; y: number }
  m: ReturnType<typeof measure>
  t: ReturnType<typeof useTranslations>
}) {
  const pa = project(a)
  const pb = project(b)
  // A price move: green up, red down (market direction, never the brand colour).
  const color = m.up ? "var(--success)" : "var(--danger)"
  const label = t("measure.readout", {
    pips: signed(m.pips, 1),
    candles: m.candles,
    time: durationLabel(m.seconds, t),
    percent: signed(m.percent, 2),
  })
  // JetBrains Mono at 11px is about 6.7px a character; the box is kept inside the plot.
  const w = label.length * 6.7 + 16
  const h = 22
  const x = Math.min(Math.max(pb.x + 8, 4), scale.plotW - w - 4)
  const y = Math.min(Math.max(m.up ? pb.y - h - 8 : pb.y + 8, 4), scale.plotH - h - 4)
  return (
    <g pointerEvents="none">
      <rect
        x={Math.min(pa.x, pb.x)}
        y={Math.min(pa.y, pb.y)}
        width={Math.abs(pb.x - pa.x)}
        height={Math.abs(pb.y - pa.y)}
        fill={`color-mix(in srgb, ${color} 14%, transparent)`}
        stroke={color}
        strokeWidth={1}
      />
      <line x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke={color} strokeWidth={1.5} strokeDasharray="4 3" />
      <rect x={x} y={y} width={w} height={h} rx={6} fill="var(--inset)" stroke={color} />
      <text x={x + 8} y={y + 15} fontSize={11} fill={color} fontFamily="var(--font-mono)">
        {label}
      </text>
    </g>
  )
}
