import type {
  GradientState,
  Motion,
  TextLayer,
  TextPos,
} from "@/lib/gradient/state"
import type { TextColorChoice } from "@/lib/gradient/text"
import { Section, Segmented, SliderRow, Toggle } from "./controls"
import type { Dict } from "./i18n"

interface Props {
  state: GradientState
  set: (fn: (s: GradientState) => GradientState) => void
  t: Dict
}

export function MotionTab({
  state,
  set,
  t,
  reducedMotion,
}: Props & { reducedMotion: boolean }) {
  const m = (patch: Partial<Motion>) =>
    set((s) => ({ ...s, motion: { ...s.motion, ...patch } }))
  return (
    <>
      <Section title={t.tabs.motion}>
        <p className="t-small mb-2 text-muted-foreground">{t.motionHint}</p>
        {reducedMotion && (
          <p className="t-small mb-2 text-muted-foreground">
            {t.reducedMotion}
          </p>
        )}
        <Toggle
          label={t.play}
          checked={state.motion.playing}
          onChange={(v) => m({ playing: v })}
        />
        <SliderRow
          label={t.duration}
          value={state.motion.duration}
          min={2}
          max={20}
          unit=" s"
          onChange={(v) => m({ duration: v })}
        />
        <SliderRow
          label={t.drift}
          value={state.motion.drift}
          min={0}
          max={100}
          onChange={(v) => m({ drift: v })}
        />
        <SliderRow
          label={t.breathe}
          value={state.motion.breathe}
          min={0}
          max={100}
          onChange={(v) => m({ breathe: v })}
        />
        <SliderRow
          label={t.hue}
          value={state.motion.hue}
          min={0}
          max={180}
          unit="°"
          onChange={(v) => m({ hue: v })}
        />
        <Toggle
          label={t.grainFlicker}
          checked={state.motion.grainFlicker}
          onChange={(v) => m({ grainFlicker: v })}
        />
      </Section>
      <Section title={t.flow}>
        <p className="t-small mb-2 text-muted-foreground">{t.flowHint}</p>
        <SliderRow
          label={t.flowAmount}
          value={state.flow.amount}
          min={0}
          max={100}
          onChange={(v) =>
            set((s) => ({ ...s, flow: { ...s.flow, amount: v } }))
          }
        />
        <SliderRow
          label={t.flowScale}
          value={state.flow.scale}
          min={0}
          max={100}
          onChange={(v) =>
            set((s) => ({ ...s, flow: { ...s.flow, scale: v } }))
          }
        />
      </Section>
    </>
  )
}

export function TextTab({
  state,
  set,
  t,
  contrast,
}: Props & { contrast: TextColorChoice | null }) {
  const x = (patch: Partial<TextLayer>) =>
    set((s) => ({ ...s, text: { ...s.text, ...patch } }))
  const ratio = contrast?.ratio ?? 0
  const verdict =
    ratio >= 4.5 ? t.contrastOk : ratio >= 3 ? t.contrastLarge : t.contrastBad
  const input =
    "t-small w-full rounded-md border border-border bg-muted px-2 py-1.5 text-foreground focus:ring-1 focus:ring-ring focus:outline-none"
  return (
    <Section title={t.textLayer}>
      <Toggle
        label={t.textOn}
        checked={state.text.enabled}
        onChange={(v) => x({ enabled: v })}
      />
      <label className="mt-2 block">
        <span className="t-label text-muted-foreground">{t.title}</span>
        <textarea
          rows={2}
          value={state.text.title}
          onChange={(e) => x({ title: e.target.value, enabled: true })}
          className={`${input} mt-1 resize-y`}
        />
      </label>
      <label className="mt-2 block">
        <span className="t-label text-muted-foreground">{t.subtitle}</span>
        <input
          value={state.text.subtitle}
          onChange={(e) => x({ subtitle: e.target.value, enabled: true })}
          className={`${input} mt-1`}
        />
      </label>
      <div className="mt-2">
        <Segmented<TextPos>
          label={t.position}
          value={state.text.pos}
          options={(["top-left", "center", "bottom-left"] as TextPos[]).map(
            (p) => ({ value: p, label: t.positions[p] })
          )}
          onChange={(v) => x({ pos: v })}
        />
        <Segmented<TextLayer["color"]>
          label={t.textColor}
          value={state.text.color}
          options={(["auto", "light", "dark"] as const).map((c) => ({
            value: c,
            label: t.textColors[c],
          }))}
          onChange={(v) => x({ color: v })}
        />
        <SliderRow
          label={t.size}
          value={state.text.size}
          min={0}
          max={100}
          onChange={(v) => x({ size: v })}
        />
      </div>
      {state.text.enabled && contrast && (
        <p className="t-small mt-2 text-muted-foreground" aria-live="polite">
          {t.contrast}:{" "}
          <span className="t-mono text-foreground">{ratio.toFixed(1)}:1</span> ·{" "}
          {verdict}
        </p>
      )}
    </Section>
  )
}
