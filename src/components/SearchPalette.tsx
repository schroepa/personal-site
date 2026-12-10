import * as React from "react"
import { createPortal } from "react-dom"
import { Search } from "lucide-react"

import { useHydrated } from "@/lib/theme"
import { Kbd } from "@/components/ui/kbd"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"

export interface SearchItem {
  title: string
  href: string
  description?: string
  /** Schlagworte, die mitdurchsucht, aber nicht angezeigt werden */
  tags?: string[]
}

interface SearchPaletteProps {
  staticPages: SearchItem[]
  projects: SearchItem[]
  posts: SearchItem[]
}

interface SearchGroup {
  label: string
  items: SearchItem[]
}

function matchesQuery(item: SearchItem, query: string): boolean {
  const haystack =
    `${item.title} ${item.description ?? ""} ${(item.tags ?? []).join(" ")}`.toLowerCase()
  return haystack.includes(query)
}

export default function SearchPalette({
  staticPages,
  projects,
  posts,
}: SearchPaletteProps) {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [activeIndex, setActiveIndex] = React.useState(0)
  const mounted = useHydrated()

  const inputRef = React.useRef<HTMLInputElement>(null)
  const itemRefs = React.useRef<Array<HTMLAnchorElement | null>>([])

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    // Andere Seitenteile (z. B. die 404-Seite) öffnen die Suche per Event
    function onOpenRequest() {
      setOpen(true)
    }
    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("open-search", onOpenRequest)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("open-search", onOpenRequest)
    }
  }, [])

  function handleOpenChange(next: boolean) {
    setOpen(next)
    if (next) {
      setQuery("")
      setActiveIndex(0)
    }
  }

  const groups = React.useMemo<SearchGroup[]>(() => {
    const q = query.trim().toLowerCase()
    const filter = (items: SearchItem[]) =>
      q ? items.filter((item) => matchesQuery(item, q)) : items

    return [
      { label: "Seiten", items: filter(staticPages) },
      { label: "Projekte", items: filter(projects) },
      { label: "Blog", items: filter(posts) },
    ].filter((group) => group.items.length > 0)
  }, [query, staticPages, projects, posts])

  const flatItems = React.useMemo(
    () => groups.flatMap((group) => group.items),
    [groups]
  )

  // Hält activeIndex gültig, ohne es per Effect nachträglich zu korrigieren,
  // wenn die gefilterte Liste (durch Tippen) kleiner wird.
  const clampedActiveIndex = React.useMemo(
    () => Math.min(activeIndex, Math.max(0, flatItems.length - 1)),
    [activeIndex, flatItems.length]
  )

  React.useEffect(() => {
    itemRefs.current = itemRefs.current.slice(0, flatItems.length)
  }, [flatItems.length])

  React.useEffect(() => {
    itemRefs.current[clampedActiveIndex]?.scrollIntoView({ block: "nearest" })
  }, [clampedActiveIndex])

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (flatItems.length === 0) return

    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActiveIndex(Math.min(clampedActiveIndex + 1, flatItems.length - 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActiveIndex(Math.max(clampedActiveIndex - 1, 0))
    } else if (e.key === "Enter") {
      e.preventDefault()
      itemRefs.current[clampedActiveIndex]?.click()
    }
  }

  let flatIndex = -1

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-cursor="button"
        className="hidden items-center gap-2 text-[length:var(--fs-sm)] text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
      >
        <Search className="size-3.5" aria-hidden="true" />
        Suche
        <Kbd>⌘K</Kbd>
      </button>

      {mounted &&
        createPortal(
          <button
            type="button"
            onClick={() => setOpen(true)}
            data-cursor="button"
            aria-label="Suche öffnen"
            className="fixed top-[1.375rem] right-[calc(var(--grid-pad)_-_11px_+_44px_+_0.25rem)] z-[70] flex size-11 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-[12px] backdrop-saturate-[1.6] sm:hidden"
          >
            <Search className="size-4.5" aria-hidden="true" />
          </button>,
          document.body
        )}

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent
          showCloseButton={false}
          overlayClassName="search-overlay"
          className="search-panel"
          onOpenAutoFocus={(e) => {
            e.preventDefault()
            inputRef.current?.focus()
          }}
        >
          <DialogTitle className="sr-only">Suche</DialogTitle>
          <DialogDescription className="sr-only">
            Seiten, Projekte und Blogartikel durchsuchen
          </DialogDescription>

          <div className="search-head">
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Suchen"
              className="search-input"
              aria-label="Seiten, Projekte und Blog durchsuchen"
              role="combobox"
              aria-expanded="true"
              aria-controls="search-palette-results"
              aria-activedescendant={
                flatItems[clampedActiveIndex]
                  ? `search-result-${clampedActiveIndex}`
                  : undefined
              }
            />
            <span className="search-hint" aria-hidden="true">
              Esc
            </span>
          </div>

          <div
            id="search-palette-results"
            role="listbox"
            className="search-results"
          >
            {flatItems.length === 0 ? (
              <p className="search-empty">
                Keine Treffer. Versuch einen kürzeren Begriff oder ein Thema wie
                „Design System“ oder „Typografie“.
              </p>
            ) : (
              groups.map((group) => (
                <div key={group.label} className="search-group">
                  <p className="search-group-label">
                    <span>{group.label}</span>
                    <span className="tabular-nums">{group.items.length}</span>
                  </p>
                  <ul className="search-list">
                    {group.items.map((item) => {
                      flatIndex += 1
                      const index = flatIndex
                      const isActive = index === clampedActiveIndex
                      return (
                        <li key={item.href}>
                          <a
                            ref={(el) => {
                              itemRefs.current[index] = el
                            }}
                            id={`search-result-${index}`}
                            role="option"
                            aria-selected={isActive}
                            href={item.href}
                            data-cursor="link"
                            data-active={isActive || undefined}
                            onMouseEnter={() => setActiveIndex(index)}
                            onClick={() => setOpen(false)}
                            className="search-item"
                          >
                            <span className="search-item-text">
                              <span className="search-item-title">
                                {item.title}
                              </span>
                              {item.description && (
                                <span className="search-item-desc">
                                  {item.description}
                                </span>
                              )}
                            </span>
                            <span
                              className="search-item-arrow"
                              aria-hidden="true"
                            >
                              →
                            </span>
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))
            )}
          </div>

          <div className="search-foot" aria-hidden="true">
            <span>
              <b>↑↓</b> Wählen
            </span>
            <span>
              <b>↵</b> Öffnen
            </span>
            <span>
              <b>Esc</b> Schließen
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
