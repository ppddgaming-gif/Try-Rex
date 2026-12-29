"use client"

import { useEffect, useRef, useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { ArrowLeft, ArrowRight, Check, LoaderCircle, RotateCcw, X } from "lucide-react"
import { ExampleChartView } from "@/components/learn/example-chart"
import { RexArt } from "@/components/rex-mascot"
import type { ChartEx, Facts } from "@/lib/learn/detect"
import type { Locale } from "@/lib/i18n/locale"
import type { Decision, Difficulty } from "@/lib/learn/practice-grade"
import type { Text } from "@/lib/learn/types"

// Tebak Pattern: practice on real charts, three levels. Questions come one at
// a time from /api/belajar/latihan; the candles after the decision arrive
// only with the answer and then play forward. Never scored, nothing saved
// except, in this tab, which questions were already seen.

type Question = { id: string; total: number; chart: ChartEx; choices: { key: string; name: Text }[]; keyCount: number }
type Reveal = {
  pattern: string
  name: Text
  nameRight: boolean | null
  tapsRight: boolean | null
  keys: number[]
  decision: Decision
  decisionRight: boolean | null
  dir: 1 | -1 | 0
  facts: Facts
  stopPips: number
  roomPips: number | null
  worked: boolean | null
  visible: number
  text: { shape: Text; meaning: Text; watch: Text }
  chart: ChartEx
}

const post = async <T,>(body: unknown): Promise<T> => {
  const r = await fetch("/api/belajar/latihan", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
  if (!r.ok) throw new Error(String(r.status))
  return (await r.json()) as T
}

export function PracticeRunner({ level }: { level: 2 | 4 }) {
  const t = useTranslations("learn.practice")
  const locale = useLocale() as Locale
  const [difficulty, setDifficulty] = useState<Difficulty>("easy")
  const [q, setQ] = useState<Question | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)
  const [name, setName] = useState<string | null>(null)
  const [taps, setTaps] = useState<number[]>([])
  const [cursor, setCursor] = useState<number | null>(null)
  const [decision, setDecision] = useState<Decision | null>(null)
  const [reveal, setReveal] = useState<Reveal | null>(null)
  const [shown, setShown] = useState(0)
  const seen = useRef<string[]>([])

  const fetchNext = (d: Difficulty) => post<Question>({ action: "next", level, difficulty: d, seen: seen.current })
  function apply(nq: Question) {
    seen.current = [...seen.current, nq.id].slice(-200)
    setQ(nq)
    setName(null)
    setTaps([])
    setCursor(null)
    setDecision(null)
    setReveal(null)
    setShown(nq.chart.bars.length)
  }

  async function next(d = difficulty) {
    setBusy(true)
    setError(false)
    try {
      apply(await fetchNext(d))
    } catch {
      setError(true)
    } finally {
      setBusy(false)
    }
  }

  function choose(d: Difficulty) {
    setDifficulty(d)
    void next(d)
  }

  async function check() {
    if (!q) return
    setBusy(true)
    try {
      const r = await post<Reveal>({ action: "answer", id: q.id, name: difficulty !== "medium" ? name : undefined, taps: difficulty === "medium" ? taps : undefined, decision: difficulty === "hard" ? decision : undefined })
      setReveal(r)
      setShown(r.visible)
    } catch {
      setError(true)
    } finally {
      setBusy(false)
    }
  }

  // The first question once the page is open (a difficulty change deals one from its handler).
  useEffect(() => {
    let live = true
    fetchNext("easy")
      .then((nq) => live && apply(nq))
      .catch(() => live && setError(true))
    return () => {
      live = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // After the answer, the next candles play one by one.
  useEffect(() => {
    if (!reveal || shown >= reveal.chart.bars.length) return
    const id = setTimeout(() => setShown((n) => n + 1), 220)
    return () => clearTimeout(id)
  }, [reveal, shown])

  const toggle = (i: number) => setTaps((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]))
  const pick = (i: number) => {
    setCursor(i)
    if (difficulty === "medium" && !reveal) toggle(i)
  }
  const ready = difficulty === "medium" ? taps.length > 0 : difficulty === "hard" ? name !== null && decision !== null : name !== null
  const chart = reveal ? reveal.chart : q?.chart
  const visibleCount = q?.chart.bars.length ?? 0

  const say = (x: Text) => x[locale]
  const pipsWord = (n: number) => t("pips", { n })
  const done = reveal !== null && shown >= reveal.chart.bars.length
  const moved = reveal && done ? Math.round((reveal.chart.bars[reveal.chart.bars.length - 1][4] - reveal.chart.bars[reveal.visible - 1][4]) / (reveal.chart.pair.endsWith("JPY") ? 0.01 : 0.0001)) : 0

  return (
    <div className="flex flex-col gap-4">
      <div role="radiogroup" aria-label={t("difficulty")} className="grid grid-cols-3 gap-1 rounded-xl bg-inset p-1">
        {(["easy", "medium", "hard"] as const).map((d) => (
          <button
            key={d}
            type="button"
            role="radio"
            aria-checked={difficulty === d}
            onClick={() => choose(d)}
            className={["min-h-11 rounded-lg text-sm font-semibold transition-colors", difficulty === d ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"].join(" ")}
          >
            {t(`levels.${d}`)}
          </button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">{t(`hints.${difficulty}`, { n: q?.keyCount ?? 1, kind: level === 2 ? "candle" : "chart" })}</p>

      {error && <p role="alert" className="rounded-xl border border-primary/40 bg-primary/10 px-3 py-2 text-sm">{t("error")}</p>}

      {chart && q ? (
        <figure className="rounded-2xl border border-border bg-card p-3 sm:p-4">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-md border border-border bg-muted/40 px-2 py-1 font-mono font-semibold">
              {chart.pair} {chart.tf}
            </span>
            <span className="text-muted-foreground">{t("real")}</span>
          </div>
          <ExampleChartView
            ex={chart}
            locale={locale}
            visible={reveal ? shown : visibleCount}
            tapped={reveal ? reveal.keys : taps}
            cursor={cursor}
            onPick={reveal ? undefined : pick}
            bare={!reveal}
          />
          {q.total > visibleCount && !reveal && <p className="mt-2 text-xs text-faint">{t("future")}</p>}
          {difficulty === "medium" && !reveal && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button type="button" aria-label={t("left")} onClick={() => setCursor((c) => Math.max(0, (c ?? visibleCount) - 1))} className="btn btn-ghost btn-sm">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" aria-label={t("right")} onClick={() => setCursor((c) => Math.min(visibleCount - 1, (c ?? -1) + 1))} className="btn btn-ghost btn-sm">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" disabled={cursor === null} onClick={() => cursor !== null && toggle(cursor)} className="btn btn-ghost btn-sm">
                {cursor !== null && taps.includes(cursor) ? t("unmark") : t("mark")}
              </button>
              <button type="button" disabled={taps.length === 0} onClick={() => setTaps([])} className="btn btn-ghost btn-sm">
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> {t("clear")}
              </button>
              <span className="text-xs text-muted-foreground">{t("marked", { n: taps.length })}</span>
            </div>
          )}
        </figure>
      ) : (
        <div className="flex h-[260px] items-center justify-center rounded-2xl border border-border bg-card">
          <LoaderCircle className="h-5 w-5 animate-spin text-muted-foreground" aria-label={t("loading")} />
        </div>
      )}

      {q && difficulty !== "medium" && (
        <fieldset disabled={!!reveal} className="grid gap-2 sm:grid-cols-2">
          <legend className="mb-2 text-sm font-semibold">{t("whichPattern")}</legend>
          {q.choices.map((c) => {
            const right = reveal && c.key === reveal.pattern
            const wrong = reveal && c.key === name && c.key !== reveal.pattern
            return (
              <button
                key={c.key}
                type="button"
                aria-pressed={name === c.key}
                onClick={() => setName(c.key)}
                className={[
                  "flex min-h-11 items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm font-semibold transition-colors",
                  right ? "border-success bg-success/10" : wrong ? "border-danger bg-danger/10" : name === c.key ? "border-primary bg-primary/10" : "border-border hover:border-primary/50",
                ].join(" ")}
              >
                {say(c.name)}
                {right && <Check className="h-4 w-4 text-success" aria-hidden="true" />}
                {wrong && <X className="h-4 w-4 text-danger" aria-hidden="true" />}
              </button>
            )
          })}
        </fieldset>
      )}

      {q && difficulty === "hard" && (
        <fieldset disabled={!!reveal} className="grid grid-cols-3 gap-2">
          <legend className="mb-2 text-sm font-semibold">{t("whatNow")}</legend>
          {(["buy", "sell", "wait"] as const).map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={decision === d}
              onClick={() => setDecision(d)}
              className={[
                "min-h-12 rounded-xl border-2 font-display text-sm font-bold transition-colors",
                d === "buy" ? "border-success text-success" : d === "sell" ? "border-danger text-danger" : "border-wait text-wait",
                decision === d ? (d === "buy" ? "bg-success/15" : d === "sell" ? "bg-danger/15" : "bg-wait/15") : "",
              ].join(" ")}
            >
              {d.toUpperCase()}
            </button>
          ))}
        </fieldset>
      )}

      {q && !reveal && (
        <button type="button" onClick={() => void check()} disabled={!ready || busy} className="btn">
          {busy ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : null} {t("check")}
        </button>
      )}

      {reveal && (
        <section aria-live="polite" className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
          <div className="flex items-start gap-3">
            <RexArt size={56} mood={reveal.nameRight === false || reveal.tapsRight === false || reveal.decisionRight === false ? "thinking" : "happy"} className="shrink-0" />
            <div className="min-w-0 flex-1 text-sm leading-relaxed">
              {reveal.nameRight !== null && <p className={`font-semibold ${reveal.nameRight ? "text-success" : "text-danger"}`}>{reveal.nameRight ? t("nameRight", { name: say(reveal.name) }) : t("nameWrong", { name: say(reveal.name) })}</p>}
              {reveal.tapsRight !== null && <p className={`font-semibold ${reveal.tapsRight ? "text-success" : "text-danger"}`}>{reveal.tapsRight ? t("tapsRight", { name: say(reveal.name) }) : t("tapsWrong", { name: say(reveal.name) })}</p>}
              <p className="mt-2">
                <span className="font-semibold">{t("shape")}</span> {say(reveal.text.shape)}
              </p>
              <p className="mt-1">
                <span className="font-semibold">{t("meaning")}</span> {say(reveal.text.meaning)}
              </p>
              <p className="mt-1">
                <span className="font-semibold">{t("watch")}</span> {say(reveal.text.watch)}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-inset p-3 text-sm leading-relaxed">
            <p className="font-semibold">{t("positionTitle")}</p>
            <ul className="mt-1 flex flex-col gap-1">
              {(["trend", "level", "room"] as const).map((k) => (
                <li key={k} className="flex gap-2">
                  {reveal.facts[k] ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" /> : <X className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden="true" />}
                  <span>{t(`facts.${level === 2 ? k : `${k}4`}`, { stop: pipsWord(reveal.stopPips), room: reveal.roomPips === null ? t("noLevel") : pipsWord(reveal.roomPips) })}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2">{reveal.decision === "wait" ? t("supportsWait") : t("supportsSide", { side: reveal.decision.toUpperCase() })}</p>
            {reveal.decisionRight !== null && (
              <p className={`mt-1 font-semibold ${reveal.decisionRight ? "text-success" : "text-danger"}`}>{reveal.decisionRight ? t("decisionRight") : t("decisionWrong", { side: reveal.decision.toUpperCase() })}</p>
            )}
          </div>

          {done && (
            <p className="text-sm leading-relaxed">
              {level === 2
                ? reveal.dir === 0
                  ? t("afterDoji", { dir: moved >= 0 ? "up" : "down", pips: pipsWord(Math.abs(moved)) })
                  : t("after2", { dir: moved >= 0 ? "up" : "down", pips: pipsWord(Math.abs(moved)), worked: reveal.worked ? "yes" : "no" })
                : t("after4", { worked: reveal.worked ? "yes" : "no" })}{" "}
              <span className="text-muted-foreground">{t("oneSample")}</span>
            </p>
          )}

          <button type="button" onClick={() => void next()} disabled={busy} className="btn">
            {t("next")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </section>
      )}
    </div>
  )
}
