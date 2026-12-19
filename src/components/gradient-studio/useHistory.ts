import { useCallback, useReducer } from "react"

const LIMIT = 100
const GROUP_MS = 600

interface H<T> {
  past: T[]
  present: T
  future: T[]
  last: number
}

type Action<T> =
  | { type: "set"; next: T | ((prev: T) => T); now: number }
  | { type: "undo" }
  | { type: "redo" }
  | { type: "reset"; value: T }

function reducer<T>(h: H<T>, a: Action<T>): H<T> {
  if (a.type === "set") {
    const value =
      typeof a.next === "function" ? (a.next as (p: T) => T)(h.present) : a.next
    if (value === h.present) return h
    const group = a.now - h.last < GROUP_MS
    return {
      past: group ? h.past : [...h.past, h.present].slice(-LIMIT),
      present: value,
      future: [],
      last: a.now,
    }
  }
  if (a.type === "reset") {
    return { past: [], present: a.value, future: [], last: 0 }
  }
  if (a.type === "undo") {
    if (!h.past.length) return h
    return {
      past: h.past.slice(0, -1),
      present: h.past[h.past.length - 1],
      future: [...h.future, h.present],
      last: 0,
    }
  }
  if (!h.future.length) return h
  return {
    past: [...h.past, h.present],
    present: h.future[h.future.length - 1],
    future: h.future.slice(0, -1),
    last: 0,
  }
}

/**
 * Zustand mit Undo/Redo. Schnelle Folgen von Änderungen (Slider ziehen)
 * werden zu einem Schritt zusammengefasst.
 */
export function useHistory<T>(initial: () => T) {
  const [h, dispatch] = useReducer(
    reducer as (h: H<T>, a: Action<T>) => H<T>,
    undefined,
    () => ({ past: [], present: initial(), future: [], last: 0 })
  )
  const set = useCallback(
    (next: T | ((prev: T) => T)) =>
      dispatch({ type: "set", next, now: performance.now() }),
    []
  )
  const undo = useCallback(() => dispatch({ type: "undo" }), [])
  const redo = useCallback(() => dispatch({ type: "redo" }), [])
  const reset = useCallback(
    (value: T) => dispatch({ type: "reset", value }),
    []
  )
  return {
    state: h.present,
    set,
    undo,
    redo,
    reset,
    canUndo: h.past.length > 0,
    canRedo: h.future.length > 0,
  }
}
