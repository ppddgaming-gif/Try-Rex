"use client"

import { createContext, useContext } from "react"
import { isUnlocked } from "@/lib/learn/levels"
import type { LevelId } from "@/lib/learn/types"

const AllLevelsOpen = createContext(false)

/** Opens every Belajar 101 level, for a competition judge (lib/judge.ts). */
export function LevelsOpenProvider({ open, children }: { open: boolean; children: React.ReactNode }) {
  return <AllLevelsOpen value={open}>{children}</AllLevelsOpen>
}

/** isUnlocked, except that every level is open for a judge. */
export function useLevelOpen() {
  const all = useContext(AllLevelsOpen)
  return (progress: Parameters<typeof isUnlocked>[0], level: LevelId) => all || isUnlocked(progress, level)
}
