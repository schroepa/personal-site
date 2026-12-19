import { useRef, useState } from "react"
import { Lock } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { thumbStyle } from "@/lib/gradient/code"
import {
  addOrb,
  applyPalette,
  harmonyPalette,
  HARMONIES,
  paletteFromImage,
  parseHexList,
  type Harmony,
} from "@/lib/gradient/palette"
import { PRESET_GROUPS, PRESETS } from "@/lib/gradient/presets"
import {
  BLEND_MODES,
  MAX_ORBS,
  type GradientState,
  type Orb,
} from "@/lib/gradient/state"
import { cn } from "@/lib/utils"
import {
  Btn,
  ColorField,
  Section,
  SelectRow,
  SliderRow,
  Toggle,
} from "./controls"
import type { Dict, Lang } from "./i18n"

interface Props {
  state: GradientState
  set: (fn: (s: GradientState) => GradientState) => void
  lang: Lang
  t: Dict
  currentPreset: number
  onPreset: (i: number) => void
  selected: number
  setSelected: (i: number) => void
  locked: boolean[]
  setLocked: (fn: (l: boolean[]) => boolean[]) => void
}

export default function DesignTab({
  state,
  set,
  lang,
  t,
  currentPreset,
  onPreset,
  selected,
  setSelected,
  locked,
  setLocked,
}: Props) {
  const [base, setBase] = useState(state.orbs[0]?.color ?? "#C8906A")
  const [harmony, setHarmony] = useState<Harmony>("analog")
  const [dark, setDark] = useState(false)
  const [hex, setHex] = useState("")
  const fileRef = useRef<HTMLInputElement>(null)

  const updateOrb = (i: number, patch: Partial<Orb>) =>
    set((s) => ({
      ...s,
      orbs: s.orbs.map((o, k) => (k === i ? { ...o, ...patch } : o)),
    }))

  const removeOrb = (i: number) => {
    set((s) =>
      s.orbs.length <= 1 ? s : { ...s, orbs: s.orbs.filter((_, k) => k !== i) }
    )
    setLocked((l) => l.filter((_, k) => k !== i))
    setSelected(Math.max(0, i - 1))
  }

  const duplicateOrb = (i: number) => {
    set((s) =>
      s.orbs.length >= MAX_ORBS
        ? s
        : {
            ...s,
            orbs: [
              ...s.orbs.slice(0, i + 1),
              { ...s.orbs[i], x: s.orbs[i].x + 8, y: s.orbs[i].y + 8 },
              ...s.orbs.slice(i + 1),
            ],
          }
    )
    setLocked((l) => [...l.slice(0, i + 1), false, ...l.slice(i + 1)])
  }

  return (
    <>
      <Section title={t.presets}>
        {PRESET_GROUPS.map((g) => (
          <div key={g.label.de} className="mb-2">
            <p className="t-label mb-1 text-muted-foreground">
              {g.label[lang]}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {PRESETS.slice(g.from, g.to).map((p, k) => {
                const i = g.from + k
                return (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => onPreset(i)}
                    title={p.name}
                    aria-label={p.name}
                    aria-pressed={currentPreset === i}
                    className="flex flex-col items-center gap-1 focus:outline-none"
                  >
                    <span
                      className={cn(
                        "block aspect-[16/10] w-full rounded-md transition-all duration-150",
                        currentPreset === i
                          ? "ring-2 ring-foreground ring-offset-2 ring-offset-card"
                          : "ring-1 ring-border hover:ring-foreground/40"
                      )}
                      style={thumbStyle(p)}
                    />
                    <span className="t-label w-full truncate text-center text-muted-foreground">
                      {p.name}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </Section>

      <Section title={t.palette}>
        <ColorField label={t.baseColor} value={base} onChange={setBase} />
        <SelectRow
          label={t.harmony}
          value={harmony}
          options={HARMONIES.map((h) => ({ value: h, label: t.harmonies[h] }))}
          onChange={setHarmony}
        />
        <Toggle label={t.darkBg} checked={dark} onChange={setDark} />
        <div className="mt-2 flex flex-wrap gap-2">
          <Btn
            onClick={() =>
              set((s) =>
                applyPalette(
                  s,
                  harmonyPalette(base, harmony, s.orbs.length, dark)
                )
              )
            }
          >
            {t.apply}
          </Btn>
          <Btn onClick={() => fileRef.current?.click()} title={t.fromImageHint}>
            {t.fromImage}
          </Btn>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            aria-label={t.fromImage}
            onChange={async (e) => {
              const f = e.target.files?.[0]
              e.target.value = ""
              if (!f) return
              const cols = await paletteFromImage(f, state.orbs.length + 1)
              set((s) => applyPalette(s, cols, false))
            }}
          />
        </div>
        <div className="mt-3 flex gap-2">
          <input
            value={hex}
            onChange={(e) => setHex(e.target.value)}
            placeholder={t.hexPlaceholder}
            aria-label={t.hexList}
            className="t-mono min-w-0 flex-1 rounded-md border border-border bg-muted px-2 py-1.5 text-foreground focus:ring-1 focus:ring-ring focus:outline-none"
          />
          <Btn
            disabled={parseHexList(hex).length === 0}
            onClick={() => set((s) => applyPalette(s, parseHexList(hex)))}
          >
            {t.apply}
          </Btn>
        </div>
      </Section>

      <Section
        title={`${t.orbs} · ${state.orbs.length}/${MAX_ORBS}`}
        aside={
          <Btn
            disabled={state.orbs.length >= MAX_ORBS}
            onClick={() => {
              set(addOrb)
              setLocked((l) => [...l, false])
              setSelected(state.orbs.length)
            }}
          >
            + {t.addOrb}
          </Btn>
        }
      >
        <Accordion
          type="single"
          collapsible
          value={`orb-${selected}`}
          onValueChange={(v) => v && setSelected(Number(v.slice(4)))}
        >
          {state.orbs.map((orb, i) => (
            <AccordionItem key={i} value={`orb-${i}`}>
              <AccordionTrigger className="py-2.5 hover:no-underline">
                <span className="flex items-center gap-2.5">
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full border border-border"
                    style={{ background: orb.color }}
                  />
                  <span className="t-label text-foreground">
                    {t.orb} {i + 1}
                  </span>
                  {locked[i] && (
                    <Lock
                      size={12}
                      className="text-muted-foreground"
                      aria-label={t.lock}
                    />
                  )}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-3">
                <ColorField
                  label={t.color}
                  value={orb.color}
                  onChange={(v) => updateOrb(i, { color: v })}
                />
                <SelectRow
                  label={t.blend}
                  value={orb.blend}
                  options={BLEND_MODES.map((b) => ({
                    value: b,
                    label: t.blends[b],
                  }))}
                  onChange={(v) => updateOrb(i, { blend: v })}
                />
                <SliderRow
                  label={t.opacity}
                  value={orb.op}
                  min={0}
                  max={100}
                  unit="%"
                  onChange={(v) => updateOrb(i, { op: v })}
                />
                <SliderRow
                  label={t.softness}
                  value={orb.blur}
                  min={0}
                  max={150}
                  onChange={(v) => updateOrb(i, { blur: v })}
                />
                <SliderRow
                  label="X"
                  value={orb.x}
                  min={-30}
                  max={130}
                  unit="%"
                  onChange={(v) => updateOrb(i, { x: v })}
                />
                <SliderRow
                  label="Y"
                  value={orb.y}
                  min={-30}
                  max={130}
                  unit="%"
                  onChange={(v) => updateOrb(i, { y: v })}
                />
                <SliderRow
                  label={t.width}
                  value={orb.w}
                  min={10}
                  max={150}
                  unit="%"
                  onChange={(v) => updateOrb(i, { w: v })}
                />
                <SliderRow
                  label={t.height}
                  value={orb.h}
                  min={10}
                  max={150}
                  unit="%"
                  onChange={(v) => updateOrb(i, { h: v })}
                />
                <SliderRow
                  label={t.orbMotion}
                  value={orb.motion}
                  min={0}
                  max={200}
                  unit="%"
                  onChange={(v) => updateOrb(i, { motion: v })}
                />
                <div className="mt-2 flex flex-wrap gap-2">
                  <Btn
                    aria-pressed={!!locked[i]}
                    onClick={() =>
                      setLocked((l) => {
                        const n = [...l]
                        n[i] = !n[i]
                        return n
                      })
                    }
                  >
                    {locked[i] ? t.unlock : t.lock}
                  </Btn>
                  <Btn
                    disabled={state.orbs.length >= MAX_ORBS}
                    onClick={() => duplicateOrb(i)}
                  >
                    {t.duplicate}
                  </Btn>
                  <Btn
                    disabled={state.orbs.length <= 1}
                    onClick={() => removeOrb(i)}
                  >
                    {t.remove}
                  </Btn>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      <Section title={t.global}>
        <ColorField
          label={t.background}
          value={state.bg}
          onChange={(v) => set((s) => ({ ...s, bg: v }))}
        />
        <SliderRow
          label={t.grain}
          value={state.grain}
          min={0}
          max={25}
          unit="%"
          onChange={(v) => set((s) => ({ ...s, grain: v }))}
        />
        <SliderRow
          label={t.grainSize}
          value={state.grainSize}
          min={1}
          max={4}
          onChange={(v) => set((s) => ({ ...s, grainSize: v }))}
        />
        <Toggle
          label={t.grainColor}
          checked={state.grainColor}
          onChange={(v) => set((s) => ({ ...s, grainColor: v }))}
        />
      </Section>
    </>
  )
}
