import { SKETCHES, type Sketch } from "@/lib/learn/sketches"

// A schematic shape (lib/learn/sketches.ts) as SVG in the theme's colours.
// It keeps its aspect ratio so labels never stretch, and always says it's a
// drawing, not data. EMA and MACD lines are computed from the drawn path.

const W = 360
const H = 190
const SUB = 84

type P = [number, number]

/** The path sampled every quarter slot, for the smoothed lines. */
function samples(path: P[]): P[] {
  const out: P[] = []
  for (let k = 1; k < path.length; k++) {
    const [x1, y1] = path[k - 1]
    const [x2, y2] = path[k]
    for (let x = x1; x < x2; x += 0.25) out.push([x, y1 + ((y2 - y1) * (x - x1)) / (x2 - x1)])
  }
  out.push(path[path.length - 1])
  return out
}
function ema(v: number[], n: number) {
  const a = 2 / (n + 1)
  let cur = v[0]
  return v.map((x) => (cur = a * x + (1 - a) * cur))
}

export function SketchFigure({ name, label }: { name: string; label: string }) {
  const s: Sketch | undefined = SKETCHES[name]
  if (!s) return null
  const sub = s.rsi || s.macd
  const all = [...(s.grey ?? []), ...(s.candles ?? [])]
  // Candle-only sketches: narrow candles centred, the y range fitted to them.
  const candlesOnly = all.length > 0 && !s.path
  const h = candlesOnly ? 150 : H
  const total = h + (sub ? SUB + 8 : 0)
  const gap = candlesOnly ? Math.min((W - 36) / (all.length + 1), 40) : (W - 36) / s.n
  const left = candlesOnly ? (W - gap * (all.length + 1)) / 2 : 18
  const lo = candlesOnly ? Math.min(...all.map((c) => c[2])) - 4 : 0
  const hi = candlesOnly ? Math.max(...all.map((c) => c[1])) + 4 : 100
  const x = (i: number) => left + i * gap
  const y = (v: number) => 12 + ((hi - v) / (hi - lo)) * (h - 24)
  const pts = (p: P[], yy = y) => p.map(([a, b]) => `${x(a).toFixed(1)},${yy(b).toFixed(1)}`).join(" ")
  const slot = Math.min(gap, 26)
  const dense = s.path ? samples(s.path) : []
  const fast = s.ema ? ema(dense.map((q) => q[1]), 12) : []
  const slow = s.ema ? ema(dense.map((q) => q[1]), 32) : []
  const sy = (v: number) => H + 8 + 6 + ((100 - v) / 100) * (SUB - 12)

  let macdPanel: React.ReactNode = null
  if (s.macd && dense.length) {
    const v = dense.map(([, b]) => b)
    const e26 = ema(v, 26)
    const line = ema(v, 12).map((f, i) => f - e26[i])
    const signal = ema(line, 9)
    const m = Math.max(...line.map(Math.abs), ...signal.map(Math.abs), 1e-6)
    const my = (val: number) => H + 8 + SUB / 2 - (val / m) * (SUB / 2 - 6)
    macdPanel = (
      <g>
        <line x1={x(0)} x2={x(s.n)} y1={my(0)} y2={my(0)} stroke="var(--muted-foreground)" strokeOpacity={0.5} strokeDasharray="4 4" />
        {dense.map(([a], i) =>
          i % 4 === 0 ? <rect key={i} x={x(a) - slot * 0.3} width={slot * 0.6} y={Math.min(my(line[i] - signal[i]), my(0))} height={Math.abs(my(line[i] - signal[i]) - my(0))} fill="var(--ind-hist)" opacity={0.55} /> : null,
        )}
        <polyline points={dense.map(([a], i) => `${x(a).toFixed(1)},${my(signal[i]).toFixed(1)}`).join(" ")} fill="none" stroke="var(--ind-signal)" strokeWidth={2} />
        <polyline points={dense.map(([a], i) => `${x(a).toFixed(1)},${my(line[i]).toFixed(1)}`).join(" ")} fill="none" stroke="var(--ind-macd)" strokeWidth={2.5} />
        <text x={x(0)} y={H + 20} fontSize={11} fontWeight={700} fill="var(--ind-macd)" fontFamily="var(--font-mono)">
          MACD
        </text>
      </g>
    )
  }

  return (
    <figure className="rounded-2xl border border-border bg-inset p-3">
      <svg viewBox={`0 0 ${W} ${total}`} role="img" aria-label={label} className="mx-auto h-auto w-full max-w-md">
        {s.boxes?.map((b, k) => (
          <rect key={k} x={x(b.x1)} width={x(b.x2) - x(b.x1)} y={y(b.y2)} height={y(b.y1) - y(b.y2)} fill={b.kind === "demand" ? "var(--success)" : "var(--danger)"} opacity={0.2} />
        ))}
        {s.lines?.map((l, k) => (
          <g key={k}>
            <polyline
              points={pts(l.pts)}
              fill="none"
              stroke={l.kind === "swing" ? "var(--wait)" : l.kind === "target" || l.kind === "level" ? "var(--primary)" : l.kind === "muted" ? "var(--border)" : "var(--foreground)"}
              strokeWidth={l.kind === "muted" ? 1.5 : 2.5}
              strokeDasharray={l.kind === "target" ? "7 5" : l.kind === "muted" ? "4 4" : undefined}
            />
            {l.label && (
              <text x={x(l.pts[l.pts.length - 1][0]) - 2} y={y(l.pts[l.pts.length - 1][1]) - 5} textAnchor="end" fontSize={11} fontWeight={700} fill={l.kind === "muted" ? "var(--muted-foreground)" : "var(--primary)"} fontFamily="var(--font-mono)">
                {l.label}
              </text>
            )}
          </g>
        ))}
        {s.path && <polyline points={pts(s.path)} fill="none" stroke="var(--foreground)" strokeWidth={2.5} strokeLinejoin="round" />}
        {s.ema && dense.length > 0 && (
          <>
            <polyline points={dense.map(([a], i) => `${x(a).toFixed(1)},${y(slow[i]).toFixed(1)}`).join(" ")} fill="none" stroke="var(--ind-ema50)" strokeWidth={2} />
            <polyline points={dense.map(([a], i) => `${x(a).toFixed(1)},${y(fast[i]).toFixed(1)}`).join(" ")} fill="none" stroke="var(--ind-ema20)" strokeWidth={2} />
          </>
        )}
        {all.map(([o, h, l, c], i) => {
          const grey = i < (s.grey?.length ?? 0)
          const color = grey ? "var(--muted-foreground)" : c >= o ? "var(--success)" : "var(--danger)"
          const cx = x(i + 1)
          return (
            <g key={i} opacity={grey ? 0.45 : 1}>
              <line x1={cx} x2={cx} y1={y(h)} y2={y(l)} stroke={color} strokeWidth={3} />
              <rect x={cx - slot * 0.32} width={slot * 0.64} y={y(Math.max(o, c))} height={Math.max(2, y(Math.min(o, c)) - y(Math.max(o, c)))} fill={color} />
            </g>
          )
        })}
        {s.marks?.map((m, k) => (
          <g key={k}>
            {m.kind === "ring" ? (
              <circle cx={x(m.x)} cy={y(m.y)} r={6} fill="var(--inset)" stroke="var(--foreground)" strokeWidth={2} />
            ) : (
              <path d={m.kind === "up" ? `M${x(m.x)},${y(m.y) + 4} l-6,12 h12 z` : `M${x(m.x)},${y(m.y) - 4} l-6,-12 h12 z`} fill="var(--primary)" />
            )}
            {m.label && (
              <text x={x(m.x)} y={y(m.y) - 11} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--foreground)" fontFamily="var(--font-mono)">
                {m.label}
              </text>
            )}
          </g>
        ))}
        {s.rsi && (
          <g>
            {s.rsi.guides.map((gv) => (
              <g key={gv}>
                <line x1={x(0)} x2={x(s.n)} y1={sy(gv)} y2={sy(gv)} stroke="var(--muted-foreground)" strokeOpacity={0.45} strokeDasharray="4 4" />
                <text x={x(s.n) + 4} y={sy(gv) + 4} fontSize={10} fill="var(--muted-foreground)" fontFamily="var(--font-mono)">
                  {gv}
                </text>
              </g>
            ))}
            {s.rsi.lines?.map((l, k) => <polyline key={k} points={pts(l, sy)} fill="none" stroke="var(--wait)" strokeWidth={2.5} />)}
            <polyline points={pts(s.rsi.pts, sy)} fill="none" stroke="var(--ind-rsi)" strokeWidth={2.5} />
            <text x={x(0)} y={H + 20} fontSize={11} fontWeight={700} fill="var(--ind-rsi)" fontFamily="var(--font-mono)">
              RSI
            </text>
          </g>
        )}
        {macdPanel}
      </svg>
      <figcaption className="mt-2 text-center text-xs text-muted-foreground">{label}</figcaption>
    </figure>
  )
}
