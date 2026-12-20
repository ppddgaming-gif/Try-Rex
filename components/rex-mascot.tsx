import Image from "next/image"

/** The four faces the small Rex shows (logo and chrome). */
export type RexMood = "neutral" | "happy" | "grimace" | "thinking"

/**
 * Rex's expressions (public/maskot/rex-*.webp, 600×600, transparent),
 * rendered from the 3D model. Used wherever Rex reacts; the head-only `Rex`
 * is for the logo and anything under ~40px, where a full body can't be read.
 * A changed picture gets a new file name: the image optimizer caches by URL.
 */
export type RexArtMood = RexMood | "sad" | "angry" | "dizzy" | "tired" | "explain"

const ART: Record<RexArtMood, string> = {
  happy: "rex-happy",
  sad: "rex-sad",
  angry: "rex-angry",
  thinking: "rex-thinking",
  dizzy: "rex-dizzy",
  grimace: "rex-dizzy",
  tired: "rex-tired",
  explain: "rex-explain",
  neutral: "rex-explain",
}

/**
 * Rex's full body, in a fixed square box (no layout shift while it loads).
 * Decorative unless `label` is given. The picture leaves room around the
 * body, so pick a size about a third larger than the head-only Rex needs.
 */
export function RexArt({
  mood = "neutral",
  size = 96,
  label,
  className = "",
  priority = false,
  fluid = false,
}: {
  mood?: RexArtMood
  size?: number
  label?: string
  className?: string
  /** Above the fold on its page: load it right away. */
  priority?: boolean
  /** The box size comes from `className` (responsive sizes); `size` is only the largest it gets. */
  fluid?: boolean
}) {
  return (
    <Image
      src={`/maskot/${ART[mood]}.webp`}
      width={size}
      height={size}
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      priority={priority}
      draggable={false}
      className={`shrink-0 select-none object-contain ${className}`}
      style={fluid ? undefined : { width: size, height: size }}
    />
  )
}

/**
 * Small Rex for the logo, nav, avatar and anything under ~40px: his 3D head
 * (public/maskot/rex-head-*.webp, rendered from rex-3d.glb). He reacts rather
 * than sitting there as a static logo: neutral for chrome and idle screens,
 * happy for a good score, a grimace for a risky decision, thinking while an
 * answer or evaluation is pending. Decorative unless `label` is given.
 */
export function Rex({
  mood = "neutral",
  size = 72,
  label,
  className = "",
}: {
  mood?: RexMood
  size?: number
  label?: string
  className?: string
}) {
  return (
    <Image
      src={`/maskot/rex-head-${mood}.webp`}
      width={size}
      height={size}
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      draggable={false}
      className={`shrink-0 select-none object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  )
}

/** Rex as a large decorative figure tucked into the corner of a card. */
export function RexMascot({ mood = "neutral", className = "" }: { mood?: RexArtMood; className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`}>
      <RexArt mood={mood} size={136} />
    </div>
  )
}
