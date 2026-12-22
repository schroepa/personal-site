export type TopoVariant = "header" | "thumb" | "card" | "og"

export interface TopoVariantConfig {
  lines: number
  lw: [number, number]
  still: [number, number]
  nominalH: number
}

export const TOPO_VERSION: number
export const TOPO_VARIANTS: Record<TopoVariant, TopoVariantConfig>
export const TOPO_GLSL_NOISE: string
export const TOPO_VERT: string
export const TOPO_FRAG: string
export function topoSeed(slug: string): number
export function topoDensity(tags?: string[]): number
export function topoLines(variant: TopoVariant, tags?: string[]): number
export function topoHiLevel(
  variant: TopoVariant,
  seed: number,
  lines: number
): number
export function renderTopoAlpha(
  w: number,
  h: number,
  opts: {
    seed: number
    lines: number
    lw: number
    lwMajor: number
    hiLevel?: number
    t?: number
  }
): { lines: Uint8Array; hiLine: Uint8Array; hiFill: Uint8Array }
