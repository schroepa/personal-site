import React, { useId } from "react"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

export function Section({
  title,
  children,
  aside,
}: {
  title: string
  children: React.ReactNode
  aside?: React.ReactNode
}) {
  return (
    <section className="border-b border-border px-4 py-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="t-label m-0 tracking-widest text-muted-foreground uppercase">
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  )
}

export function SliderRow({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  unit?: string
  onChange: (v: number) => void
}) {
  return (
    <div className="grid grid-cols-[6.75rem_1fr_2.75rem] items-center gap-2 py-1.5">
      <span className="t-label truncate text-muted-foreground">{label}</span>
      <Slider
        min={min}
        max={max}
        step={step}
        value={[value]}
        thumbLabel={label}
        onValueChange={([v]: number[]) => onChange(v)}
      />
      <span className="t-label text-right text-muted-foreground tabular-nums">
        {Math.round(value * 10) / 10}
        {unit}
      </span>
    </div>
  )
}

export function ColorField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="grid grid-cols-[6.75rem_1fr] items-center gap-2 py-1.5">
      <span className="t-label text-muted-foreground">{label}</span>
      <label className="flex cursor-pointer items-center gap-2">
        <span
          className="relative block h-6 w-6 shrink-0 overflow-hidden rounded border border-border"
          style={{ background: value }}
        >
          <input
            type="color"
            value={value.toLowerCase()}
            aria-label={label}
            onChange={(e) => onChange(e.target.value.toUpperCase())}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </span>
        <span className="t-mono text-muted-foreground">{value}</span>
      </label>
    </div>
  )
}

export function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 py-1.5">
      <span className="t-label text-muted-foreground">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-5 w-9 shrink-0 rounded-full border border-border transition-colors duration-150",
          checked ? "bg-[var(--primary-ink)]" : "bg-muted"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform duration-150",
            checked && "translate-x-4"
          )}
        />
      </button>
    </label>
  )
}

export function SelectRow<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (v: T) => void
}) {
  const id = useId()
  return (
    <div className="grid grid-cols-[6.75rem_1fr] items-center gap-2 py-1.5">
      <label htmlFor={id} className="t-label text-muted-foreground">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="t-small min-w-0 rounded-md border border-border bg-muted px-2 py-1.5 text-foreground focus:ring-1 focus:ring-ring focus:outline-none"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (v: T) => void
}) {
  return (
    <div className="grid grid-cols-[6.75rem_1fr] items-center gap-2 py-1.5">
      <span className="t-label text-muted-foreground">{label}</span>
      <div
        role="radiogroup"
        aria-label={label}
        className="flex rounded-md border border-border bg-muted p-0.5"
      >
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            onClick={() => onChange(o.value)}
            className={cn(
              "t-label flex-1 rounded px-1.5 py-1 transition-colors duration-150",
              value === o.value
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function Btn({
  children,
  primary,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean }) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "t-small inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 font-medium transition-opacity duration-150 disabled:cursor-not-allowed disabled:opacity-40",
        primary
          ? "bg-foreground text-background hover:opacity-80 active:opacity-60"
          : "border border-border bg-muted text-foreground hover:bg-muted/70",
        className
      )}
    >
      {children}
    </button>
  )
}
