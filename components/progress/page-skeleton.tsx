import { getTranslations } from "next-intl/server"
import { Skeleton } from "@/components/progress/skeleton"

// What a page shows the moment a link is tapped, while its server render
// streams in (app/(app)/loading.tsx and the Akun Demo section's). Next.js
// prefetches it for every link on screen, so it appears within a frame.
// Grey blocks only: no numbers, no copy beyond the screen-reader status.

async function Status() {
  const t = await getTranslations("common")
  return (
    <p role="status" className="sr-only">
      {t("loadingPage")}
    </p>
  )
}

const Card = ({ lines = 3, tall = false }: { lines?: number; tall?: boolean }) => (
  <div className={`rounded-2xl border border-border bg-card p-[22px] ${tall ? "min-h-64" : ""}`}>
    <Skeleton className="h-5 w-2/5" />
    <div className="mt-4 flex flex-col gap-2.5">
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} className={`h-3.5 ${i === lines - 1 ? "w-3/5" : "w-full"}`} />
      ))}
    </div>
  </div>
)

/** A page under the app shell: a heading, then a column of cards. */
export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-6 lg:px-8">
      <Status />
      <Skeleton className="h-3 w-24" />
      <Skeleton className="mt-3 h-8 w-3/5 max-w-sm" />
      <Skeleton className="mt-3 h-4 w-4/5 max-w-xl" />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card tall lines={4} />
        <Card tall lines={4} />
      </div>
      <div className="mt-4">
        <Card lines={3} />
      </div>
    </div>
  )
}

/** Inside the Akun Demo section (its header stays): the tab row, then the screen. */
export function SectionSkeleton() {
  return (
    <div className="flex flex-col gap-5">
      <Status />
      <div className="flex gap-2 overflow-hidden">
        {Array.from({ length: 5 }, (_, i) => (
          <Skeleton key={i} className="h-10 w-24 shrink-0 rounded-full" />
        ))}
      </div>
      <Card tall lines={5} />
      <div className="grid gap-4 md:grid-cols-2">
        <Card lines={3} />
        <Card lines={3} />
      </div>
    </div>
  )
}
