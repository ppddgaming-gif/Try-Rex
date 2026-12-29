import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { getLocale, getTranslations } from "next-intl/server"
import { LevelGate } from "@/components/learn/level-gate"
import { PracticeRunner } from "@/components/learn/practice-runner"
import type { Locale } from "@/lib/i18n/locale"
import { levelById } from "@/lib/learn/content"

// Tebak Pattern for Level 2 (candlestick patterns) and Level 4 (chart
// patterns): free practice on real charts, open once the level is.

export function generateStaticParams() {
  return [{ level: "2" }, { level: "4" }]
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("learn.practice")
  return { title: t("title") }
}

export default async function PracticePage({ params }: { params: Promise<{ level: string }> }) {
  const { level: raw } = await params
  const n = Number(raw)
  if (n !== 2 && n !== 4) notFound()
  const level = levelById.get(n)!
  const [t, tl, locale] = await Promise.all([getTranslations("learn.practice"), getTranslations("learn"), getLocale() as Promise<Locale>])

  return (
    <div className="mx-auto max-w-3xl px-5 py-6 lg:px-8">
      <Link href="/belajar" className="enter inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> {tl("lesson.back")}
      </Link>
      <header className="mt-2">
        <p className="eyebrow enter">
          {tl("hub.levelEyebrow", { n })} · {t("eyebrow")}
        </p>
        <h1 className="enter-focus mt-3 text-3xl font-extrabold leading-tight sm:text-[40px]">{t("title")}</h1>
        <p className="enter mt-3 text-lg text-muted-foreground">{n === 2 ? t("intro2") : t("intro4")}</p>
        <p className="mt-2 text-sm text-faint">{t("note")}</p>
        <p className="mt-1 text-sm text-faint">{level.title[locale]}</p>
      </header>
      <div className="mt-6">
        <LevelGate level={n}>
          <PracticeRunner level={n} />
        </LevelGate>
      </div>
    </div>
  )
}
