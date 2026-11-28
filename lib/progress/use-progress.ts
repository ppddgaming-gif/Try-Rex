"use client"

import { useEffect, useRef, useSyncExternalStore } from "react"
import { progressStore, type ProgressEvent } from "@/lib/progress/store"
import type { Progress } from "@/lib/progress/types"

const subscribe = (onChange: () => void) => progressStore().subscribe(onChange)
const getSnapshot = () => progressStore().loadProgress()
// The store only exists in the browser. The server render and the first
// client render both see null and show skeletons, so hydration always
// matches; the real progress arrives right after (for an account, once
// Supabase answers).
const getServerSnapshot = () => null

/** Progress, or null while it hasn't loaded yet (render a skeleton). */
export function useProgress(): Progress | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

/** Run `handler` for each XP gain (XP chip, level-up toast). */
export function useProgressEvents(handler: (event: ProgressEvent) => void) {
  // Latest handler in a ref, so callers can pass an inline function without
  // resubscribing on every render.
  const ref = useRef(handler)
  useEffect(() => {
    ref.current = handler
  })
  useEffect(
    () =>
      progressStore().subscribe((event) => {
        if (event) ref.current(event)
      }),
    [],
  )
}

/** XP an Akun Latihan trade earned on the server; updates the level and announces it. */
export function addServerXp(amount: number) {
  return progressStore().addServerXp(amount)
}
