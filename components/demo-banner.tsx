import { RotateCcw } from "lucide-react"
import { getTranslations } from "next-intl/server"

/**
 * On every page of the demo account (lib/demo-account.ts): says its data is
 * sample data, and starts it over. A plain form post, so it works before
 * JavaScript loads.
 */
export async function DemoBanner() {
  const t = await getTranslations("nav.demoMode")
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-inset px-5 py-2.5">
      <p className="text-sm text-muted-foreground">
        <span className="eyebrow mr-2">{t("label")}</span>
        {t("body")}
      </p>
      <form action="/demo/restart" method="post">
        <button type="submit" className="btn btn-ghost btn-sm">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          {t("restart")}
        </button>
      </form>
    </div>
  )
}
