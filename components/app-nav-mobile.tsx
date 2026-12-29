import { BrandMark } from "@/components/brand-mark"
import { LocaleSwitcher } from "@/components/locale-switcher"
import { TourButton } from "@/components/tour/tour-button"

// The phone's top bar, below the lg breakpoint where the sidebar is hidden:
// the logo, the language and the tour button. Moving between pages is the
// bottom bar's job (AppTabBar), within reach of the thumb.
export function AppNavMobile() {
  return (
    <header className="glass-bar sticky top-0 z-40 border-b border-border lg:hidden" style={{ viewTransitionName: "app-header" }}>
      <div className="flex h-16 items-center justify-between px-5">
        <BrandMark />
        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <TourButton variant="bar" />
        </div>
      </div>
    </header>
  )
}
