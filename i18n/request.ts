import { cookies } from "next/headers"
import { getRequestConfig } from "next-intl/server"
import { DEFAULT_LOCALE, LOCALE_COOKIE, NAMESPACES, isLocale, type Locale } from "@/lib/i18n/locale"
import { DEFAULT_ZONE, TZ_COOKIE, parseZoneCookie } from "@/lib/timezone"

// next-intl's per-request config. The locale comes from the cookie the
// language switcher writes (lib/i18n/actions.ts), so URLs stay as they are.

async function loadMessages(locale: Locale) {
  const parts = await Promise.all(
    NAMESPACES.map(async (ns) => [ns, (await import(`../messages/${locale}/${ns}.json`)).default] as const),
  )
  return Object.fromEntries(parts)
}

export default getRequestConfig(async () => {
  const store = await cookies()
  const raw = store.get(LOCALE_COOKIE)?.value
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE
  return {
    locale,
    messages: await loadMessages(locale),
    // The player's zone (lib/timezone.ts): getTimeZone() on the server,
    // useTimeZone() in the browser. Jakarta until the browser has written it.
    timeZone: parseZoneCookie(store.get(TZ_COOKIE)?.value)?.zone ?? DEFAULT_ZONE,
  }
})
