"use client"

import type { ReactNode } from "react"
import { usePathname } from "next/navigation"

/**
 * Wraps a layout's {children} so a new page rises in (`.page-rise` in
 * globals.css) while the layout around it (sidebar, headers, the auth card)
 * stays put. Keyed by pathname, so each route mounts fresh and its loading
 * skeleton (app/(app)/loading.tsx) appears at once; query-string changes such
 * as the dashboard filters keep the key and don't animate. Nothing waits for
 * the animation: the page is interactive from its first frame.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  return (
    <div key={pathname} className="page-rise">
      {children}
    </div>
  )
}
