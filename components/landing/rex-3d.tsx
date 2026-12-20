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

/** Facing the visitor, a little to his left, as in the picture he fades in from. */
const FRONT = "-22deg 82deg auto"
/** After a drag he turns back to face the visitor this long after release. */
const RETURN_MS = 1800

const reducedMotion = () =>
  document.documentElement.dataset.motion === "reduce" || window.matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Rex in 3D for the landing hero: the flat illustration shows first, and the
 * model fades in over it once it has loaded. He faces the visitor (no spin:
 * half of every turn would show his back); drag turns him, and he turns back
 * shortly after release. Zoom and pan are off so the page still scrolls.
 */
export function Rex3D({ size }: { size: number }) {
  const t = useTranslations("landing.hero")
  const [viewer, setViewer] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!window.matchMedia(WIDE).matches) return
    let live = true
    import("@google/model-viewer").then(() => {
      if (live) setViewer(true)
    })
    return () => {
      live = false
    }
  }, [])

  // model-viewer's events are plain DOM events, which React doesn't map, so listen directly.
  const onElement = (el: HTMLElement | null) => {
    if (!el) return
    const mv = el as HTMLElement & { loaded?: boolean; cameraOrbit: string; jumpCameraToGoal: () => void }
    const done = () => setLoaded(true)
    // Already loaded (a cached model can finish before this runs): show it now.
    if (mv.loaded) done()
    let timer: ReturnType<typeof setTimeout> | undefined
    const hold = () => clearTimeout(timer)
    const release = () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        mv.cameraOrbit = FRONT
        // model-viewer eases the camera there; with reduced motion, go straight.
        if (reducedMotion()) mv.jumpCameraToGoal()
      }, RETURN_MS)
    }
    el.addEventListener("load", done)
    el.addEventListener("pointerdown", hold)
    el.addEventListener("pointerup", release)
    el.addEventListener("pointercancel", release)
    return () => {
      clearTimeout(timer)
      el.removeEventListener("load", done)
      el.removeEventListener("pointerdown", hold)
      el.removeEventListener("pointerup", release)
      el.removeEventListener("pointercancel", release)
    }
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
          camera-orbit={FRONT}
          className={["absolute inset-0 h-full w-full transition-opacity duration-500", loaded ? "opacity-100" : "opacity-0"].join(" ")}
          style={{ "--poster-color": "transparent", touchAction: "pan-y" } as CSSProperties}
        />
      )}
    </div>
  )
}
