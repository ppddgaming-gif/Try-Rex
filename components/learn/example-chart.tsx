import { CandlestickChart } from "@/components/candlestick-chart"
import { CHART, PLOT_W, candleX, frameOf, priceToY, slotWidth, type Candle } from "@/lib/chart-geometry"
import type { ChartEx } from "@/lib/learn/detect"
import type { Locale } from "@/lib/i18n/locale"

// One real example chart from lib/learn/examples.json. Pure (no hooks), so
// lessons render it on the server and Tebak Pattern in the browser. Every
// overlay is placed with the same priceToY() and candleX() as the candles.

const dateFmt = new Map<string, Intl.DateTimeFormat>()
function axisLabel(t: number, axis: ChartEx["axis"], locale: Locale) {
  const key = `${locale}|${axis}`
  let f = dateFmt.get(key)
  if (!f) {
    f = new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", axis === "wib" ? { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", hourCycle: "h23" } : { timeZone: "Asia/Jakarta", day: "numeric", month: "short" })
    dateFmt.set(key, f)
  }
  return f.format(new Date(t * 1000))
}

const LINE_COLOR = { ema20: "var(--ind-ema20)", ema50: "var(--ind-ema50)" } as const
const HLINE = {
  close: { stroke: "var(--muted-foreground)", dash: "6 5" },
  open: { stroke: "var(--muted-foreground)", dash: "6 5" },
  stop: { stroke: "var(--danger)", dash: "3 4" },
  target: { stroke: "var(--primary)", dash: "8 5" },
  level: { stroke: "var(--primary)", dash: undefined },
} as const

export type ChartViewProps = {
  ex: ChartEx
  locale: Locale
  /** Show only the first `visible` candles (practice); the rest of the slots stay masked. */
  visible?: number
  /** Candles marked by the player (Tebak Pattern, "Sedang"). */
  tapped?: number[]
  /** Hide the overlays that give the answer away (practice before answering). */
  bare?: boolean
  small?: boolean
  /** Practice: the candle under the keyboard cursor, and a tap that picks the candle under the finger. */
  cursor?: number | null
  onPick?: (index: number) => void
}

export function ExampleChartView({ ex, locale, visible, tapped = [], bare = false, small = false, cursor = null, onPick }: ChartViewProps) {
  const total = ex.bars.length
  const shown = Math.min(total, visible ?? total)
  const all: Candle[] = ex.bars.map(([, o, h, l, c]) => ({ o, h, l, c }))
  // Masked slots hold flat copies of the last shown close: the chart's spacing stays, nothing new leaks.
  const last = all[shown - 1]
  const candles = all.map((c, i) => (i < shown ? c : { o: last.c, h: last.c, l: last.c, c: last.c }))
  const inView = (i: number) => i < shown
  const extra: number[] = []
  if (!bare) {
    for (const h of ex.hlines ?? []) if (inView(h.from ?? 0)) extra.push(h.price)
    for (const z of ex.zones ?? []) extra.push(z.top, z.bottom)
    for (const s of ex.segments ?? []) extra.push(s.p1, s.p2)
  }
  for (const l of ex.lines ?? []) for (let i = 0; i < shown; i++) if (l.values[i] !== null) extra.push(l.values[i] as number)
  const frame = frameOf(candles.slice(0, shown), extra)
  const y = (p: number) => priceToY(p, frame.min, frame.max)
  const x = (i: number) => candleX(i, total)
  const slot = slotWidth(total)
  const top = CHART.PAD_TOP
  const bottom = CHART.H - CHART.PAD_BOTTOM
  const ticks = [0, 1, 2, 3].map((k) => Math.round((k * (shown - 1)) / 3))
  const timeLabels = ticks.map((i) => axisLabel(ex.bars[i][0], ex.axis, locale))

  // Text sits in HTML over the chart: inside the stretched SVG it would be squashed on a phone.
  const tags: Tag[] = []
  if (shown < total) tags.push({ x: shown * slot + (PLOT_W - shown * slot) / 2, y: (top + bottom) / 2, text: "?", color: "var(--faint)", align: "middle", big: true })
  const overlay = (
    <g>
      {!bare && ex.highlight && <rect x={ex.highlight[0] * slot} width={(ex.highlight[1] - ex.highlight[0] + 1) * slot} y={top} height={bottom - top} fill="var(--primary)" opacity={0.16} />}
      {tapped.map((i) => (
        <rect key={`tap-${i}`} x={i * slot} width={slot} y={top} height={bottom - top} fill="var(--wait)" opacity={0.28} />
      ))}
      {!bare &&
        ex.zones?.map((z, k) => (
          <rect
            key={`z-${k}`}
            x={z.i1 * slot}
            width={Math.max(slot, (Math.min(z.i2, shown - 1) - z.i1 + 1) * slot)}
            y={y(z.top)}
            height={Math.max(1, y(z.bottom) - y(z.top))}
            fill={z.kind === "demand" ? "var(--success)" : "var(--danger)"}
            opacity={0.18}
          />
        ))}
      {ex.lines?.map((l) => {
        const pts = l.values
          .slice(0, shown)
          .map((v, i) => (v === null ? null : `${x(i).toFixed(1)},${y(v).toFixed(1)}`))
          .filter(Boolean)
          .join(" ")
        return <polyline key={l.id} points={pts} fill="none" stroke={LINE_COLOR[l.id]} strokeWidth={2.5} vectorEffect="non-scaling-stroke" />
      })}
      {!bare &&
        ex.segments?.map((s, k) => (
          <line
            key={`s-${k}`}
            x1={x(s.i1)}
            y1={y(s.p1)}
            x2={x(s.i2)}
            y2={y(s.p2)}
            stroke={s.kind === "swing" ? "var(--wait)" : "var(--foreground)"}
            strokeWidth={2.5}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      {!bare &&
        ex.hlines?.map((h, k) => {
          const from = h.from ?? 0
          if (!inView(from)) return null
          const to = Math.min(h.to ?? total - 1, shown - 1)
          const s = HLINE[h.kind]
          if (h.label) tags.push({ x: Math.min(PLOT_W - 4, x(to) + slot / 2), y: y(h.price), text: h.label[locale], color: s.stroke, align: "end", above: true, clearTicks: to >= shown - 3 })
          return (
            <g key={`h-${k}`}>
              <line x1={x(from) - slot / 2} x2={x(to) + slot / 2} y1={y(h.price)} y2={y(h.price)} stroke={s.stroke} strokeWidth={2} strokeDasharray={s.dash} vectorEffect="non-scaling-stroke" />
            </g>
          )
        })}
      {!bare &&
        ex.points?.map((p, k) => {
          if (!inView(p.i)) return null
          const cx = x(p.i)
          const cy = y(p.p)
          const mark =
            p.kind === "ring" ? (
              <circle cx={cx} cy={cy} r={9} fill="none" stroke="var(--foreground)" strokeWidth={2} vectorEffect="non-scaling-stroke" />
            ) : p.kind === "up" || p.kind === "buy" ? (
              <path d={`M${cx},${cy + 6} l-8,16 h16 z`} fill={p.kind === "buy" ? "var(--wait)" : "var(--primary)"} />
            ) : p.kind === "down" || p.kind === "sell" ? (
              <path d={`M${cx},${cy - 6} l-8,-16 h16 z`} fill={p.kind === "sell" ? "var(--wait)" : "var(--primary)"} />
            ) : p.kind === "loss" ? (
              <path d={`M${cx - 7},${cy - 7} l14,14 M${cx + 7},${cy - 7} l-14,14`} stroke="var(--danger)" strokeWidth={3} vectorEffect="non-scaling-stroke" />
            ) : (
              <circle cx={cx} cy={cy} r={7} fill="none" stroke="var(--success)" strokeWidth={3} vectorEffect="non-scaling-stroke" />
            )
          const below = p.kind === "up" || p.kind === "buy"
          if (p.label) tags.push({ x: cx, y: p.kind === "ring" ? cy - 16 : below ? cy + 38 : cy - 28, text: p.label, color: "var(--foreground)", align: "middle" })
          return (
            <g key={`p-${k}`}>
              {mark}
            </g>
          )
        })}
      {cursor !== null && cursor < shown && <rect x={cursor * slot} width={slot} y={top} height={bottom - top} fill="none" stroke="var(--primary)" strokeWidth={2} vectorEffect="non-scaling-stroke" />}
      {onPick && (
        <rect
          x={0}
          y={top}
          width={shown * slot}
          height={bottom - top}
          fill="transparent"
          style={{ cursor: "pointer" }}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            onPick(Math.max(0, Math.min(shown - 1, Math.floor(((e.clientX - r.left) / r.width) * shown))))
          }}
        />
      )}
      {shown < total && (
        <g>
          <rect x={shown * slot} width={PLOT_W - shown * slot} y={top} height={bottom - top} fill="var(--inset)" />
          <line x1={shown * slot} x2={shown * slot} y1={top} y2={bottom} stroke="var(--muted-foreground)" strokeDasharray="5 5" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        </g>
      )}
    </g>
  )

  return (
    <div>
      {/* The axis numbers are HTML on top of the stretched SVG, so they keep their size on a phone. */}
      <div className={`relative ${small ? "h-[190px] sm:h-[240px]" : "h-[220px] sm:h-[280px]"}`}>
        <CandlestickChart candles={candles} min={frame.min} max={frame.max} priceTicks={frame.priceTicks} timeLabels={timeLabels} digits={ex.digits} overlay={overlay} axisText={false} />
        <Tags tags={tags} w={CHART.W} h={CHART.H} />
        {frame.priceTicks.filter((p, k, all) => (all.length <= 6 || k % 2 === 0) && y(p) <= bottom - 24).map((p) => (
          <span
            key={p}
            className="pointer-events-none absolute right-0 -translate-y-1/2 rounded bg-card/80 px-1 font-mono text-[10px] leading-none text-muted-foreground"
            style={{ top: `${(y(p) / CHART.H) * 100}%` }}
          >
            {p.toFixed(Math.max(0, ex.digits - 1))}
          </span>
        ))}
        <div className="pointer-events-none absolute bottom-0 left-0 flex justify-between font-mono text-[10px] leading-none text-muted-foreground" style={{ right: `${(1 - PLOT_W / CHART.W) * 100}%` }}>
          {timeLabels.map((l, k) => (
            <span key={k}>{l}</span>
          ))}
        </div>
      </div>
      {ex.lines && (
        <p className="mt-1 flex gap-4 font-mono text-[11px]">
          {ex.lines.map((l) => (
            <span key={l.id} style={{ color: LINE_COLOR[l.id] }}>
              {l.id === "ema20" ? "EMA 20" : "EMA 50"}
            </span>
          ))}
        </p>
      )}
      {ex.sub && <SubPanel ex={ex} shown={shown} />}
    </div>
  )
}

/** RSI or MACD under the chart, on the same candle positions. */
function SubPanel({ ex, shown }: { ex: ChartEx; shown: number }) {
  const sub = ex.sub!
  const total = ex.bars.length
  const H = 140
  const top = 12
  const bottom = 12
  const x = (i: number) => candleX(i, total)
  const slot = slotWidth(total)
  let min = 0
  let max = 100
  if (sub.kind === "macd") {
    const vals = [...sub.line, ...sub.signal, ...sub.hist].slice(0).filter((v): v is number => v !== null)
    const m = Math.max(...vals.map(Math.abs), 1e-9)
    min = -m * 1.1
    max = m * 1.1
  }
  const y = (v: number) => top + ((max - v) / (max - min)) * (H - top - bottom)
  const line = (s: (number | null)[]) =>
    s
      .slice(0, shown)
      .map((v, i) => (v === null ? null : `${x(i).toFixed(1)},${y(v).toFixed(1)}`))
      .filter(Boolean)
      .join(" ")
  return (
    <div className="relative mt-1 h-[90px] sm:h-[110px]">
      <svg viewBox={`0 0 ${CHART.W} ${H}`} className="h-full w-full" preserveAspectRatio="none" role="img" aria-label={sub.kind === "rsi" ? "RSI 14" : "MACD 12 26 9"}>
        {sub.kind === "rsi" ? (
          <>
            {[30, 50, 70].map((g) => (
              <g key={g}>
                <line x1={0} x2={PLOT_W} y1={y(g)} y2={y(g)} stroke="var(--muted-foreground)" strokeOpacity={0.4} strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
              </g>
            ))}
            <polyline points={line(sub.values)} fill="none" stroke="var(--ind-rsi)" strokeWidth={2.5} vectorEffect="non-scaling-stroke" />
            {sub.marks?.map((m, k) => (m.i < shown ? <circle key={k} cx={x(m.i)} cy={y(m.v)} r={6} fill="none" stroke="var(--foreground)" strokeWidth={2} vectorEffect="non-scaling-stroke" /> : null))}
          </>
        ) : (
          <>
            <line x1={0} x2={PLOT_W} y1={y(0)} y2={y(0)} stroke="var(--muted-foreground)" strokeOpacity={0.5} strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
            {/* One path per sign: the same bars as one rect each, at a fraction of the page weight. */}
            {[true, false].map((pos) => (
              <path
                key={String(pos)}
                fill="var(--ind-hist)"
                opacity={pos ? 0.65 : 0.35}
                d={sub.hist
                  .slice(0, shown)
                  .map((v, i) =>
                    v === null || v >= 0 !== pos ? "" : `M${(x(i) - slot * 0.3).toFixed(1)} ${Math.min(y(v), y(0)).toFixed(1)}h${(slot * 0.6).toFixed(1)}v${Math.max(0.5, Math.abs(y(v) - y(0))).toFixed(1)}h${(-slot * 0.6).toFixed(1)}z`,
                  )
                  .join("")}
              />
            ))}
            <polyline points={line(sub.signal)} fill="none" stroke="var(--ind-signal)" strokeWidth={2} vectorEffect="non-scaling-stroke" />
            <polyline points={line(sub.line)} fill="none" stroke="var(--ind-macd)" strokeWidth={2.5} vectorEffect="non-scaling-stroke" />
          </>
        )}
        {shown < total && <rect x={shown * slot} width={PLOT_W - shown * slot} y={0} height={H} fill="var(--inset)" />}
      </svg>
      <Tags
        w={CHART.W}
        h={H}
        tags={[
          { x: 8, y: top + 2, text: sub.kind === "rsi" ? "RSI 14" : "MACD 12 26 9", color: sub.kind === "rsi" ? "var(--ind-rsi)" : "var(--ind-macd)", align: "start", below: true },
          ...(sub.kind === "rsi" ? [30, 50, 70].map((g): Tag => ({ x: PLOT_W + 8, y: y(g), text: String(g), color: "var(--muted-foreground)", align: "start" })) : []),
        ]}
      />
    </div>
  )
}

type Tag = { x: number; y: number; text: string; color: string; align: "start" | "middle" | "end"; above?: boolean; below?: boolean; big?: boolean; clearTicks?: boolean }

/** Labels placed at viewBox coordinates, as percentages of the chart box. */
function Tags({ tags, w, h }: { tags: Tag[]; w: number; h: number }) {
  const tx = { start: "0%", middle: "-50%", end: "-100%" }
  return tags.map((t, k) => (
    <span
      key={k}
      className={`pointer-events-none absolute whitespace-nowrap font-mono font-bold leading-none ${t.big ? "text-2xl" : "text-[10px]"}`}
      style={{ left: `${(t.x / w) * 100}%`, top: `${(t.y / h) * 100}%`, color: t.color, transform: `translate(${t.clearTicks ? "calc(-100% - 2.75rem)" : tx[t.align]}, ${t.above ? "-130%" : t.below ? "0%" : "-50%"})` }}
    >
      {t.text}
    </span>
  ))
}
