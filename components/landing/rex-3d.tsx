"use client"

import { useEffect, useState, type CSSProperties, type DetailedHTMLProps, type HTMLAttributes } from "react"
import { useTranslations } from "next-intl"
import { RexArt } from "@/components/rex-mascot"

// The tag model-viewer registers. Attributes only: React 19 passes them to the element as they are.
type ModelViewerAttrs = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  src: string
  alt: string
  "camera-controls"?: string
  "disable-zoom"?: string
  "disable-pan"?: string
  "auto-rotate"?: string
  "auto-rotate-delay"?: string
  "rotation-per-second"?: string
  "interaction-prompt"?: string
  "shadow-intensity"?: string
  "camera-orbit"?: string
  loading?: "auto" | "lazy" | "eager"
}
declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerAttrs
    }
  }
}

/** Where the hero shows its big Rex (Tailwind's xl). Smaller screens never download the model or three.js. */
const WIDE = "(min-width: 1280px)"

const reducedMotion = () =>
  document.documentElement.dataset.motion === "reduce" || window.matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Rex in 3D for the landing hero: the flat illustration shows first, and the
 * model fades in over it once it has loaded. Drag turns him; zoom and pan are
 * off so the page still scrolls. No auto-spin when motion is reduced.
 */
export function Rex3D({ size }: { size: number }) {
  const t = useTranslations("landing.hero")
  const [viewer, setViewer] = useState<{ still: boolean } | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!window.matchMedia(WIDE).matches) return
    let live = true
    import("@google/model-viewer").then(() => {
      if (live) setViewer({ still: reducedMotion() })
    })
    return () => {
      live = false
    }
  }, [])

  // model-viewer fires a plain DOM "load" event, which React doesn't map, so listen directly.
  const onElement = (el: HTMLElement | null) => {
    if (!el) return
    const done = () => setLoaded(true)
    // Already loaded (a cached model can finish before this runs): show it now.
    if ((el as HTMLElement & { loaded?: boolean }).loaded) done()
    el.addEventListener("load", done)
    return () => el.removeEventListener("load", done)
  }

  return (
    <div className="float relative" style={{ width: size, height: size }}>
      <div
        aria-hidden={loaded}
        className={["transition-opacity duration-500", loaded ? "opacity-0" : "opacity-100"].join(" ")}
      >
        <RexArt size={size} mood="explain" priority />
      </div>
      {viewer && (
        <model-viewer
          ref={onElement}
          src="/maskot/rex-3d.glb"
          alt={t("rex3dAlt")}
          camera-controls=""
          disable-zoom=""
          disable-pan=""
          interaction-prompt="none"
          shadow-intensity="0.7"
          camera-orbit="-22deg 82deg auto"
          {...(viewer.still ? {} : { "auto-rotate": "", "auto-rotate-delay": "0", "rotation-per-second": "18deg" })}
          className={["absolute inset-0 h-full w-full transition-opacity duration-500", loaded ? "opacity-100" : "opacity-0"].join(" ")}
          style={{ "--poster-color": "transparent", touchAction: "pan-y" } as CSSProperties}
        />
      )}
    </div>
  )
}
