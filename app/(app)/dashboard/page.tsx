import type { Metadata } from "next"
import { getLocale, getTranslations } from "next-intl/server"
import { redirect } from "next/navigation"
import { DashboardView } from "@/components/dashboard/dashboard-view"
import { EvaluationCard } from "@/components/evaluation/evaluation-card"
import { NextLesson } from "@/components/learn/next-lesson"
import type { Locale } from "@/lib/i18n/locale"
import { LESSONS } from "@/lib/learn/content"
import { llmConfigured } from "@/lib/ai/groq"
import { getCurrentUser } from "@/lib/auth"
import { evaluationCounts } from "@/lib/demo/evaluation-server"
import { getAccess } from "@/lib/demo/server"
import { loadSkills } from "@/lib/progress/skills-server"

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("dashboard"))("title") }
}

export default async function DashboardPage() {
  // proxy.ts already sends guests to /login; this is the backstop in case the
  // proxy matcher ever stops covering this route.
  const user = await getCurrentUser()
  if (!user) redirect("/login?next=/dashboard")
  // New accounts answer the /start quiz first.
  if (!user.onboarding) redirect("/start?next=/dashboard")

  // AI Evaluation's card is hidden while the model or its table isn't there.
  const [locale, skills, access, counts] = await Promise.all([
    getLocale() as Promise<Locale>,
    loadSkills(user.id),
    getAccess(user.id),
    llmConfigured() ? evaluationCounts(user.id).catch(() => null) : null,
  ])

  return (
    <DashboardView
      name={user.displayName}
      avatarUrl={user.avatarUrl}
      skills={skills}
      evaluation={counts && <EvaluationCard open={access.open} unlock={access.unlock} counts={counts} />}
      nextLesson={<NextLesson lessons={LESSONS.map((l) => ({ slug: l.slug, minutes: l.minutes, title: l.title[locale], summary: l.summary[locale] }))} />}
    />
  )
}
