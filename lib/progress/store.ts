import type { SupabaseClient } from "@supabase/supabase-js"
import { levelFromXp } from "@/lib/progress/derive"
import type { Progress } from "@/lib/progress/types"
import { createClient } from "@/lib/supabase/client"

/** Emitted once per XP gain, so the UI can animate it. */
export type ProgressEvent = { xpGained: number; leveledUpTo: number | null }

/**
 * The only way the app reads progress. Components go through the useProgress
 * hook and never touch storage. XP is the Disiplin XP of Akun Latihan trades,
 * booked by the server, so only an account has any; a guest has none.
 */
export interface ProgressStore {
  /** null while progress is still loading: render a skeleton. */
  loadProgress(): Progress | null
  /**
   * XP the server has already booked (an Akun Latihan trade earns it from
   * its Disiplin score). Adds it to the total and announces the gain.
   */
  addServerXp(amount: number): ProgressEvent
  /** Called on every change, with the event for a gain. */
  subscribe(listener: (event?: ProgressEvent) => void): () => void
}

type Listener = (event?: ProgressEvent) => void

function gainEvent(before: Progress | null, after: Progress | null, xpGained: number): ProgressEvent {
  // Without both totals there is no honest level-up to announce.
  if (!before || !after) return { xpGained, leveledUpTo: null }
  const levelBefore = levelFromXp(before.xp).level
  const levelAfter = levelFromXp(after.xp).level
  return { xpGained, leveledUpTo: levelAfter > levelBefore ? levelAfter : null }
}

const NONE: Progress = { xp: 0 }

// Guests can't use Akun Latihan, so nothing is ever booked for them.
const guest: ProgressStore = {
  loadProgress: () => NONE,
  addServerXp: () => ({ xpGained: 0, leveledUpTo: null }),
  subscribe: () => () => {},
}

// ---------------------------------------------------------------------------
// Account: the Disiplin XP of Akun Latihan trades (demo_trades.xp), read
// through the player's own session.
// ---------------------------------------------------------------------------

/** Disiplin XP from Akun Latihan trades; 0 when those tables aren't there. */
async function fetchDemoXp(supabase: SupabaseClient, userId: string) {
  // PostgREST caps a response at 1000 rows, so page through.
  const PAGE = 1000
  let total = 0
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from("demo_trades")
      .select("xp")
      .eq("user_id", userId)
      .gt("xp", 0)
      .order("id")
      .range(from, from + PAGE - 1)
    if (error) return total
    total += data.reduce((s, r) => s + Number(r.xp), 0)
    if (data.length < PAGE) return total
  }
}

type AccountStore = ProgressStore & { userId: string; stop(): void }

function createAccountStore(supabase: SupabaseClient, userId: string): AccountStore {
  const listeners = new Set<Listener>()
  // Cached so useSyncExternalStore gets the same object until something changes.
  let cache: Progress | null = null
  let stopped = false

  const emit = (event?: ProgressEvent) => {
    if (!stopped) listeners.forEach((l) => l(event))
  }

  fetchDemoXp(supabase, userId).then((xp) => {
    if (stopped) return
    // The database total already includes anything announced in the meantime.
    cache = { xp }
    emit()
  })

  return {
    userId,

    loadProgress() {
      return cache
    },

    addServerXp(amount) {
      const before = cache
      cache = { xp: (cache?.xp ?? 0) + amount }
      const event = gainEvent(before, cache, amount)
      emit(event)
      return event
    },

    subscribe(listener) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },

    stop() {
      stopped = true
    },
  }
}

// ---------------------------------------------------------------------------
// The app's store: guest or account, whichever the server says is signed in.
// ---------------------------------------------------------------------------

type AppStore = ProgressStore & {
  /** Called by <ProgressAccount> with the server-rendered user; null for guests. */
  setAccount(userId: string | null): void
}

function createAppStore(): AppStore {
  const listeners = new Set<Listener>()
  const emit = (event?: ProgressEvent) => listeners.forEach((l) => l(event))

  // Until we know who is signed in, reads show a skeleton.
  let active: ProgressStore | null = null
  let account: AccountStore | null = null

  return {
    setAccount(userId) {
      if (userId ? account?.userId === userId : active === guest) return
      account?.stop()
      account = null
      if (userId) {
        let supabase: SupabaseClient
        try {
          supabase = createClient()
        } catch (error) {
          // Missing Supabase env: show the guest view rather than break the page.
          console.error("Progress: Supabase is not configured", error)
          active = guest
          emit()
          return
        }
        account = createAccountStore(supabase, userId)
        account.subscribe(emit)
        active = account
      } else {
        active = guest
      }
      emit()
    },

    loadProgress() {
      return active ? active.loadProgress() : null
    },

    addServerXp(amount) {
      return (active ?? guest).addServerXp(amount)
    },

    subscribe(listener) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}

let store: AppStore | null = null

/** The app's progress store. Browser only. */
export function progressStore(): AppStore {
  if (!store) store = createAppStore()
  return store
}
