import createNextIntlPlugin from "next-intl/plugin"

// Avatars are served from this project's Supabase Storage. Only the public
// avatars path is allowed, not the whole host.
const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : null

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "hebbkx1anhila5yf.public.blob.vercel-storage.com",
      },
      ...(supabaseHost
        ? [{ protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/avatars/**" }]
        : []),
    ],
  },
  // The Trading Game was removed; old links and bookmarks land on Belajar 101.
  async redirects() {
    return [{ source: "/trading-game", destination: "/belajar", permanent: true }]
  },
}

// next-intl reads its per-request config from i18n/request.ts.
const withNextIntl = createNextIntlPlugin("./i18n/request.ts")

export default withNextIntl(nextConfig)
