import type { ReactNode } from "react"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { SKILL_SOURCES, type SkillMeter, type SkillMeters } from "@/lib/progress/skills"
import { COMPETENCIES } from "@/lib/progress/types"
import { Avatar } from "@/components/avatar"
import { Card } from "@/components/card"
import { CompetencyMeter } from "@/components/progress/competency-meter"
import { LevelXp } from "@/components/progress/level-xp"

/**
 * Every number here is the player's own: the level from the Disiplin XP of
 * their Akun Latihan trades, and the skill meters counted on the server. DOM
 * order is the mobile order (level, skills, next lesson, AI Evaluation);
 * from lg the cards pair up in two columns and the level moves to the sidebar.
 */
export function DashboardView({
  name,
  avatarUrl,
  skills,
  nextLesson,
  evaluation,
}: {
  name: string
  avatarUrl: string | null
  /** The four skill meters, counted on the server from the player's own results. */
  skills: SkillMeters
  /** The Belajar 101 card, built on the server so lesson content stays out of the client bundle. */
  nextLesson: ReactNode
  /** AI Evaluation's card, counted on the server; null when it isn't switched on. */
  evaluation: ReactNode
}) {
  const t = useTranslations("dashboard")
  const tp = useTranslations("progress")
  // "dari 3 trade Akun Demo · 2 soal Asesmen": the counts behind a meter.
  const from = (m: SkillMeter) =>
    tp("skillFrom", { list: SKILL_SOURCES.filter((s) => m.sources[s]).map((s) => tp(`skillSources.${s}`, { n: m.sources[s] ?? 0 })).join(" · ") })

  return (
    <div className="mx-auto max-w-7xl px-5 py-6 lg:px-8">
      <header className="enter flex min-w-0 items-center gap-4">
        <Link href="/pengaturan#profil" aria-label={t("accountSettings")} className="rounded-full transition-transform duration-300 ease-spring hover:scale-105">
          <Avatar src={avatarUrl} name={name} size={52} />
        </Link>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight">{t("welcome", { name })}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{t("lead")}</p>
        </div>
      </header>

      {/* 1. Level. The sidebar carries it from lg. */}
      <Card className="mt-6 lg:hidden" tour="dash-level">
        <LevelXp />
      </Card>

      <div className="mt-4 grid grid-cols-1 items-start gap-4 lg:mt-6 lg:grid-cols-2">
        {/* 2. */}
        <Card tour="dash-skills">
          <h2 className="text-base font-semibold">{t("skills")}</h2>
          <p className="mt-1 text-xs text-muted-foreground">{t("skillsHint")}</p>
          <div className="mt-5 flex flex-col gap-5">
            {COMPETENCIES.map((key) => (
              <CompetencyMeter
                key={key}
                label={tp(`competencies.${key}`)}
                value={skills[key]?.value ?? null}
                caption={skills[key] ? from(skills[key]) : undefined}
              />
            ))}
          </div>
        </Card>

        {/* 3. Belajar 101 */}
        <div data-tour="dash-lesson">{nextLesson}</div>

        {/* 4. AI Evaluation */}
        {evaluation && <div data-tour="dash-evaluation">{evaluation}</div>}
      </div>
    </div>
  )
}
