"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { Check, ClipboardList, RotateCcw, X } from "lucide-react"

export type CaseView = { scenario: string; options: string[]; answer: number; explain: string }

/**
 * "Kasus kecil": pick an answer, then read why. Optional practice inside a
 * lesson: nothing is saved or scored, and it never locks a lesson or level.
 * Right and wrong use the answer colours, as the exam does.
 */
export function CaseQuiz({ items }: { items: CaseView[] }) {
  const t = useTranslations("learn.case")
  return (
    <section className="reveal rounded-2xl border border-primary/30 p-5" aria-label={t("title")}>
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
        <ClipboardList className="h-4 w-4" aria-hidden="true" /> {t("title")}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{t("hint")}</p>
      <ol className="mt-4 flex flex-col gap-4">
        {items.map((item, i) => (
          <CaseCard key={i} n={i + 1} item={item} />
        ))}
      </ol>
    </section>
  )
}

function CaseCard({ n, item }: { n: number; item: CaseView }) {
  const t = useTranslations("learn.case")
  const [picked, setPicked] = useState<number | null>(null)
  const done = picked !== null
  const right = picked === item.answer
  return (
    <li className="rounded-xl border border-border bg-card p-4">
      <p className="text-xs font-semibold text-faint">{t("number", { n })}</p>
      <p className="mt-1 text-[15px] leading-relaxed text-foreground/90">{item.scenario}</p>
      <div className="mt-3 flex flex-col gap-2" role="group" aria-label={t("choices")}>
        {item.options.map((o, k) => {
          const isAnswer = k === item.answer
          const isPicked = k === picked
          const tone = !done ? "border-border hover:border-primary/50" : isAnswer ? "border-success bg-success/10" : isPicked ? "border-danger bg-danger/10" : "border-border opacity-60"
          return (
            <button
              key={k}
              type="button"
              disabled={done}
              aria-pressed={isPicked}
              onClick={() => setPicked(k)}
              className={`flex min-h-11 items-start gap-2 rounded-xl border px-3 py-2.5 text-left text-sm leading-relaxed transition-colors ${tone}`}
            >
              <span className="mt-0.5 font-mono text-xs font-bold text-muted-foreground">{String.fromCharCode(65 + k)}</span>
              <span className="flex-1">{o}</span>
              {done && isAnswer && <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />}
              {done && isPicked && !isAnswer && <X className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden="true" />}
            </button>
          )
        })}
      </div>
      {done && (
        <div className="mt-3" aria-live="polite">
          <p className={`text-sm font-semibold ${right ? "text-success" : "text-danger"}`}>{right ? t("right") : t("wrong")}</p>
          <p className="mt-1 text-[15px] leading-relaxed text-foreground/90">{item.explain}</p>
          <button type="button" onClick={() => setPicked(null)} className="btn btn-ghost btn-sm mt-3">
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> {t("again")}
          </button>
        </div>
      )}
    </li>
  )
}
