import { describe, expect, it } from "vitest"
import { buildCsp, newNonce } from "./csp"

const SUPABASE = "https://abc.supabase.co"

/** Splits a policy into { directive: [values] }, the way a browser reads it. */
function parse(policy: string) {
  return Object.fromEntries(
    policy
      .split(";")
      .map((d) => d.trim().split(/\s+/))
      .map(([name, ...values]) => [name, values]),
  )
}

const prod = parse(buildCsp({ nonce: "N0NCE", supabaseUrl: SUPABASE, dev: false, https: true }))
const dev = parse(buildCsp({ nonce: "N0NCE", supabaseUrl: SUPABASE, dev: true, https: false }))

describe("buildCsp", () => {
  it.each([
    ["default-src", ["'self'"]],
    ["script-src", ["'self'", "'nonce-N0NCE'", "'strict-dynamic'", "'wasm-unsafe-eval'"]],
    ["style-src", ["'self'", "'unsafe-inline'"]],
    ["img-src", ["'self'", "blob:", "data:"]],
    ["font-src", ["'self'"]],
    ["media-src", ["'self'"]],
    ["connect-src", ["'self'", SUPABASE]],
    ["form-action", ["'self'", SUPABASE, "https://accounts.google.com", "https://github.com"]],
    ["object-src", ["'none'"]],
    ["base-uri", ["'self'"]],
    ["frame-ancestors", ["'none'"]],
    ["upgrade-insecure-requests", []],
  ])("production %s", (directive, values) => {
    expect(prod[directive]).toEqual(values)
  })

  it("never lets production scripts run from inline text or eval", () => {
    expect(prod["script-src"]).not.toContain("'unsafe-inline'")
    expect(prod["script-src"]).not.toContain("'unsafe-eval'")
  })

  // A nonce in style-src makes browsers ignore 'unsafe-inline', and every
  // style={{ }} attribute in the app would then be dropped.
  it("keeps the nonce out of style-src", () => {
    expect(prod["style-src"].join(" ")).not.toContain("nonce")
  })

  it("relaxes only what next dev needs", () => {
    expect(dev["script-src"]).toContain("'unsafe-eval'")
    expect(dev["upgrade-insecure-requests"]).toBeUndefined()
    expect(dev["frame-ancestors"]).toEqual(["'none'"])
  })

  // An offline demo runs the production build on http://localhost. Upgrading there
  // would send the app's own redirects to https://localhost, where nothing answers.
  it("upgrades to https only when the page came over https", () => {
    const laptop = parse(buildCsp({ nonce: "N", supabaseUrl: SUPABASE, dev: false, https: false }))
    expect(laptop["upgrade-insecure-requests"]).toBeUndefined()
    expect(laptop["script-src"]).toEqual(prod["script-src"].map((v: string) => v.replace("N0NCE", "N")))
  })

  it("reduces the Supabase URL to its origin", () => {
    const policy = parse(buildCsp({ nonce: "N", supabaseUrl: `${SUPABASE}/rest/v1/`, dev: false, https: true }))
    expect(policy["connect-src"]).toEqual(["'self'", SUPABASE])
  })

  it.each([[undefined], [""], ["not a url"]])("leaves Supabase out when the URL is %j", (supabaseUrl) => {
    const policy = parse(buildCsp({ nonce: "N", supabaseUrl, dev: false, https: true }))
    expect(policy["connect-src"]).toEqual(["'self'"])
    expect(policy["form-action"]).toEqual(["'self'", "https://accounts.google.com", "https://github.com"])
  })
})

describe("newNonce", () => {
  it("is base64, so it is valid inside 'nonce-…'", () => {
    expect(newNonce()).toMatch(/^[A-Za-z0-9+/]+=*$/)
  })

  it("differs on every call", () => {
    expect(new Set(Array.from({ length: 50 }, newNonce)).size).toBe(50)
  })
})
