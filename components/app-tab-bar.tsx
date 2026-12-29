"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Lock, Menu, X } from "lucide-react"
import { useTranslations } from "next-intl"
import { menuItems, navItems, TAB_HREFS } from "@/components/nav-items"
import { NavLinks, type NavLocks } from "@/components/nav-links"
import { ProfileCard, type ProfileSummary } from "@/components/profile-card"

const TABS = TAB_HREFS.map((href) => navItems.find((i) => i.href === href)!)

const isActive = (pathname: string, href: string, prefix: boolean) =>
  pathname === href || (prefix && pathname.startsWith(href + "/"))

/**
 * The phone's bottom bar, in thumb reach: four features and "Menu", which
 * opens a sheet just above it with the rest of the nav and the profile card.
 * Below lg only; the desktop sidebar has everything. Its height is
 * --tabbar-h (globals.css), which the app's bottom-sticky bars and the tour
 * card sit above.
 */
export function AppTabBar({ profile, locks }: { profile: ProfileSummary | null; locks: NavLocks }) {
  const pathname = usePathname()
  const t = useTranslations("nav")
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  // A new page closes the sheet (reset during render, React's pattern for this).
  const [seenPath, setSeenPath] = useState(pathname)
  if (seenPath !== pathname) {
    setSeenPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  const onTab = TABS.some((i) => isActive(pathname, i.href, i.match === "prefix"))

  return (
    <div className="lg:hidden">
      {/* Tapping outside the sheet closes it; Escape and the Menu tab do too. */}
      <div aria-hidden="true" data-open={open} onClick={close} className="fade-presence fixed inset-0 z-30 bg-background/60" />

      <div
        id="app-nav-menu"
        data-open={open}
        className="presence presence-up glass-card glass-strong fixed inset-x-3 bottom-[calc(var(--tabbar-h)+0.5rem)] z-40 mx-auto max-h-[70dvh] max-w-xl overflow-y-auto rounded-2xl p-3"
      >
        <NavLinks items={menuItems} onNavigate={close} locks={locks} />
        <ProfileCard profile={profile} onNavigate={close} className="mt-3" />
      </div>

      <nav
        aria-label={t("tabs.label")}
        data-tabbar=""
        className="glass-bar glass-strong fixed inset-x-0 bottom-0 z-40 border-t border-border pb-[env(safe-area-inset-bottom)]"
        style={{ viewTransitionName: "app-tabbar" }}
      >
        <ul className="mx-auto grid h-16 max-w-xl grid-cols-5">
          {TABS.map((item) => {
            const active = isActive(pathname, item.href, item.match === "prefix")
            const lock = locks[item.href]
            const Icon = item.icon
            const label = t(`items.${item.key}`)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={active ? "page" : undefined}
                  aria-label={lock ? t("locked", { label, reason: lock }) : label}
                  data-tour={item.tour}
                  className={tabClass(active)}
                >
                  <TabIcon active={active}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    {lock && (
                      <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-inset ring-1 ring-border">
                        <Lock className="h-2.5 w-2.5 text-faint" aria-hidden="true" />
                      </span>
                    )}
                  </TabIcon>
                  <span className="max-w-full truncate px-1">{t(`tabs.${item.key}`)}</span>
                </Link>
              </li>
            )
          })}
          <li>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="app-nav-menu"
              aria-label={open ? t("closeMenu") : t("openMenu")}
              data-tour="nav-menu"
              className={tabClass(open || !onTab)}
            >
              <TabIcon active={open || !onTab}>
                {/* Keyed so the new icon mounts and turns in, instead of popping. */}
                <span key={open ? "close" : "open"} className="icon-swap flex">
                  {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
                </span>
              </TabIcon>
              <span className="max-w-full truncate px-1">{t("tabs.menu")}</span>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  )
}

const tabClass = (active: boolean) =>
  [
    "flex h-full w-full flex-col items-center justify-center gap-1 text-[11px] font-semibold leading-none transition-colors",
    active ? "text-primary" : "text-muted-foreground hover:text-foreground",
  ].join(" ")

/** The icon, on an amber pill when its tab is the current page. */
function TabIcon({ active, children }: { active: boolean; children: React.ReactNode }) {
  return (
    <span
      className={[
        "relative flex h-8 w-14 items-center justify-center rounded-full transition-colors duration-300",
        active ? "bg-primary/15" : "",
      ].join(" ")}
    >
      {children}
    </span>
  )
}
