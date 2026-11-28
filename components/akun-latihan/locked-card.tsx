import Link from "next/link"
import { BookOpen, CheckCircle2, Lock } from "lucide-react"
import { useTranslations } from "next-intl"
import { Card } from "@/components/card"
import { RexArt } from "@/components/rex-mascot"
import type { Unlock } from "@/lib/demo/access"

/** Guests: sign in first. */
export function GuestLockedCard() {
  const t = useTranslations("demo.ui.locked")
  return (
    <Card className="glow-card flex flex-col items-center py-12 text-center sm:p-12">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 ring-1 ring-primary/30">
        <Lock className="h-6 w-6 text-primary" aria-hidden="true" />
      </span>
      <h2 className="mt-5 text-xl font-bold">{t("guestTitle")}</h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">{t("guestBody")}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/login?next=/akun-latihan" className="btn btn-sm">
          {t("signIn")}
        </Link>
        <Link href="/signup" className="btn btn-ghost btn-sm">
          {t("signUp")}
        </Link>
      </div>
    </Card>
  )
}

/** Signed in, but the Belajar 101 exams aren't all on the account yet. */
export function ExamsLockedCard({ unlock }: { unlock: Unlock }) {
  const t = useTranslations("demo.ui.locked")
  const td = useTranslations("demo")
  const counts = { passed: unlock.passed, needed: unlock.needed }
  return (
    <Card className="glow-card flex flex-col items-center py-12 text-center sm:p-12">
      <RexArt size={108} mood="thinking" className="float" />
      <h2 className="mt-5 text-xl font-bold">{t("examsTitle")}</h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">{td("unlock.hint", counts)}</p>

      <ol className="mt-6 flex w-full max-w-xs flex-col gap-2 text-left" aria-label={t("examsAria", counts)}>
        {unlock.levels.map(({ level, passed }) => (
          <li key={level} className="flex min-h-11 items-center gap-3 rounded-xl bg-inset px-4 py-2 ring-1 ring-border">
            {passed ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            ) : (
              <Lock className="h-4 w-4 shrink-0 text-faint" aria-hidden="true" />
            )}
            <span className="flex-1 text-sm font-semibold">{t("examLevel", { n: level })}</span>
            <span className={`text-xs ${passed ? "text-primary" : "text-muted-foreground"}`}>{passed ? t("examPassed") : t("examMissing")}</span>
          </li>
        ))}
      </ol>

      {unlock.next !== null && (
        <Link href={`/belajar/ujian/${unlock.next}`} className="btn mt-6">
          <BookOpen className="h-4 w-4" /> {t("goToExam", { n: unlock.next })}
        </Link>
      )}
      <p className="mt-3 max-w-sm text-xs text-faint">{t("signedInNote")}</p>
    </Card>
  )
}
