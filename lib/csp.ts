// The Content-Security-Policy: the browser's list of what a page may load and
// run. proxy.ts builds a fresh one per request. The other security headers
// never change, so they live in next.config.mjs.

/** A one-time value that marks this response's own inline scripts as ours. */
export function newNonce() {
  return btoa(crypto.randomUUID())
}

function originOf(url: string | undefined) {
  try {
    return url ? [new URL(url).origin] : []
  } catch {
    return []
  }
}

export function buildCsp({
  nonce,
  supabaseUrl,
  dev,
  https,
}: {
  nonce: string
  supabaseUrl: string | undefined
  dev: boolean
  /** Whether the page itself arrived over HTTPS. */
  https: boolean
}) {
  const supabase = originOf(supabaseUrl)

  const directives = [
    ["default-src", "'self'"],
    // Only scripts carrying this response's nonce run, plus whatever those load.
    // next dev needs eval for its error overlay; production never does.
    // 'wasm-unsafe-eval' lets WebAssembly compile (three.js, under the landing hero's 3D Rex,
    // starts its mesh decoder on import). It does not allow eval() or new Function().
    ["script-src", "'self'", `'nonce-${nonce}'`, "'strict-dynamic'", "'wasm-unsafe-eval'", ...(dev ? ["'unsafe-eval'"] : [])],
    // The app sets style={{ }} attributes throughout (chart geometry, meter
    // widths). Don't add the nonce here: a nonce makes browsers ignore
    // 'unsafe-inline', which would drop every one of them.
    ["style-src", "'self'", "'unsafe-inline'"],
    // blob: is the avatar preview before upload. Remote images, Supabase avatars
    // included, arrive through /_next/image, which is 'self'.
    ["img-src", "'self'", "blob:", "data:"],
    ["font-src", "'self'"],
    ["media-src", "'self'"],
    // The browser client talks to Supabase directly: progress sync, avatar upload.
    ["connect-src", "'self'", ...supabase],
    // Browsers check this on every redirect after a form post, and social login
    // without JavaScript goes form -> Supabase -> provider.
    ["form-action", "'self'", ...supabase, "https://accounts.google.com", "https://github.com"],
    ["object-src", "'none'"],
    ["base-uri", "'self'"],
    ["frame-ancestors", "'none'"],
    // Only when the page came over HTTPS. Over plain http (next dev, or a production
    // build run on a laptop for an offline demo) browsers would upgrade the app's own
    // redirects to https://localhost, where nothing answers.
    ...(https ? [["upgrade-insecure-requests"]] : []),
  ]

  return directives.map((directive) => directive.join(" ")).join("; ")
}
