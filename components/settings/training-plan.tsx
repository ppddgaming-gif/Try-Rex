"use client"

import Link from "next/link"
import { RotateCcw } from "lucide-react"
import { useTranslations } from "next-intl"
import { Card } from "@/components/card"
import { Skeleton } from "@/components/progress/skeleton"
import { answerLabelKey, type OnboardingRecord } from "@/lib/onboarding"
import { useOnboarding } from "@/lib/use-onboarding"

/**
 * Settings > Latihan: what the player answered in the /start quiz, and a way
 * to retake it. Accounts pass their record; guests read the device.
 */
export function TrainingPlan({ serverRecord }: { serverRecord?: OnboardingRecord | null }) {
  const record = useOnboarding(serverRecord)
  const t = useTranslations("onboarding")
  const label = (key: string | null, fallback: string) => (key ? t(key) : fallback)

  return (
    <Card className="sm:p-7">
      <h2 className="text-base font-semibold">{t("plan.title")}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{t("plan.lead")}</p>
      {record === undefined ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {[0, 1].map((i) => (
            <Skeleton key={i} className="h-[62px] rounded-xl" />
          ))}
        </div>
      ) : record && !record.skipped ? (
        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          <Item label={t("result.experience")} value={label(answerLabelKey("experience", record.answers.experience), "—")} />
          <Item label={t("result.skill")} value={label(answerLabelKey("skill", record.answers.skill), "—")} />
        </dl>
      ) : (
        <p className="mt-5 text-sm text-muted-foreground">
          {record?.skipped ? t("plan.skipped") : t("plan.notTaken")}
        </p>
      )}
      <Link href="/start?ulang=1&next=/pengaturan%23latihan" className="btn btn-ghost btn-sm mt-5">
        <RotateCcw className="h-4 w-4" /> {t("plan.retake")}
      </Link>
    </Card>
  )
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-inset px-4 py-3">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-sm font-semibold">{value}</dd>
    </div>
  )
}
