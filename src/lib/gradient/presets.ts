import { makeOrb, normalize, type GradientState, type Orb } from "./state"

type O = Partial<Orb> & Pick<Orb, "color" | "x" | "y" | "w" | "h">

function preset(
  name: string,
  bg: string,
  grain: number,
  orbs: O[],
  extra: Partial<GradientState> = {}
): GradientState {
  return normalize({
    name,
    bg,
    grain,
    seed: name.length * 97 + bg.charCodeAt(2),
    orbs: orbs.map((o) => makeOrb(o)),
    ...extra,
  })
}

export const PRESETS: GradientState[] = [
  preset("Rosé Dawn", "#F5EDE8", 10, [
    { color: "#C8906A", x: 15, y: 20, w: 65, h: 60, blur: 90, op: 72 },
    { color: "#B87FA8", x: 72, y: 60, w: 55, h: 65, blur: 80, op: 60 },
    { color: "#E8C4B0", x: 40, y: 80, w: 60, h: 50, blur: 70, op: 55 },
    { color: "#9B7090", x: 85, y: 15, w: 40, h: 50, blur: 85, op: 45 },
  ]),
  preset("Dusty Mauve", "#EDE8F0", 9, [
    { color: "#A07898", x: 10, y: 10, w: 70, h: 55, blur: 95, op: 75 },
    { color: "#C8A090", x: 65, y: 55, w: 60, h: 60, blur: 80, op: 62 },
    { color: "#D4B8CC", x: 50, y: -10, w: 55, h: 50, blur: 75, op: 50 },
    { color: "#887098", x: 80, y: 75, w: 45, h: 55, blur: 90, op: 48 },
  ]),
  preset("Warm Dusk", "#F2EBE5", 11, [
    { color: "#D4906C", x: 60, y: 10, w: 70, h: 60, blur: 100, op: 68 },
    { color: "#A87888", x: 5, y: 55, w: 60, h: 65, blur: 85, op: 65 },
    { color: "#E0C4A8", x: 30, y: 70, w: 65, h: 45, blur: 70, op: 52 },
    { color: "#C09898", x: 75, y: 65, w: 40, h: 50, blur: 90, op: 42 },
  ]),
  preset("Pale Plum", "#ECE8F2", 10, [
    { color: "#9880B8", x: 20, y: 15, w: 65, h: 70, blur: 90, op: 70 },
    { color: "#C8A0A8", x: 65, y: 50, w: 60, h: 55, blur: 80, op: 58 },
    { color: "#B890C4", x: -5, y: 65, w: 55, h: 60, blur: 95, op: 50 },
    { color: "#D4B8D0", x: 80, y: 5, w: 45, h: 50, blur: 75, op: 45 },
  ]),
  preset("Fig & Cream", "#F0EAE8", 12, [
    { color: "#9A6878", x: 5, y: 5, w: 60, h: 65, blur: 88, op: 72 },
    { color: "#C8A888", x: 55, y: 60, w: 70, h: 55, blur: 80, op: 60 },
    { color: "#B88898", x: 70, y: 5, w: 50, h: 60, blur: 92, op: 55 },
    { color: "#E8C8B8", x: 25, y: 75, w: 60, h: 45, blur: 70, op: 48 },
  ]),
  preset("Blush Mist", "#F4EDEC", 10, [
    { color: "#D4A0A8", x: 30, y: 5, w: 75, h: 55, blur: 100, op: 70 },
    { color: "#A88898", x: -5, y: 50, w: 60, h: 70, blur: 85, op: 62 },
    { color: "#C8B0C0", x: 65, y: 65, w: 55, h: 55, blur: 75, op: 52 },
    { color: "#E0C0B8", x: 80, y: 20, w: 45, h: 50, blur: 90, op: 44 },
  ]),
  // Dunkel
  preset("Nachtblau", "#0E1220", 14, [
    { color: "#2B3F8F", x: -10, y: 10, w: 75, h: 70, blur: 110, op: 80 },
    { color: "#6A3FA0", x: 55, y: 45, w: 60, h: 65, blur: 100, op: 65 },
    {
      color: "#1F7A8C",
      x: 30,
      y: -15,
      w: 55,
      h: 50,
      blur: 95,
      op: 55,
      blend: "screen",
    },
    {
      color: "#C05A8A",
      x: 75,
      y: 75,
      w: 40,
      h: 45,
      blur: 90,
      op: 40,
      blend: "screen",
    },
  ]),
  preset("Glut", "#140B08", 15, [
    { color: "#B8401E", x: 10, y: 40, w: 70, h: 65, blur: 105, op: 80 },
    {
      color: "#E08A2E",
      x: 55,
      y: 10,
      w: 55,
      h: 55,
      blur: 95,
      op: 62,
      blend: "screen",
    },
    { color: "#6E1B2C", x: 60, y: 60, w: 60, h: 60, blur: 100, op: 70 },
    {
      color: "#F2C46B",
      x: 30,
      y: 70,
      w: 35,
      h: 35,
      blur: 80,
      op: 35,
      blend: "screen",
    },
  ]),
  preset(
    "Aurora",
    "#07130F",
    13,
    [
      {
        color: "#1FA37A",
        x: -5,
        y: 5,
        w: 80,
        h: 45,
        blur: 100,
        op: 75,
        blend: "screen",
      },
      {
        color: "#3B6FD9",
        x: 40,
        y: 30,
        w: 70,
        h: 50,
        blur: 110,
        op: 60,
        blend: "screen",
      },
      {
        color: "#8E4FD1",
        x: 60,
        y: 60,
        w: 55,
        h: 50,
        blur: 100,
        op: 50,
        blend: "screen",
      },
      { color: "#0C3B30", x: 10, y: 65, w: 70, h: 45, blur: 90, op: 70 },
    ],
    { flow: { amount: 35, scale: 55 } }
  ),
  // Kräftig
  preset("Sorbet", "#FFF3E6", 8, [
    { color: "#FF6B6B", x: 0, y: 0, w: 60, h: 65, blur: 90, op: 80 },
    { color: "#FFC24B", x: 55, y: 5, w: 55, h: 60, blur: 85, op: 75 },
    { color: "#5EC8D8", x: 50, y: 55, w: 60, h: 60, blur: 90, op: 70 },
    { color: "#B77BFF", x: -5, y: 55, w: 55, h: 55, blur: 95, op: 65 },
  ]),
  preset("Lagune", "#E8F6F5", 9, [
    { color: "#0FA3B1", x: 10, y: 10, w: 70, h: 60, blur: 95, op: 70 },
    { color: "#B5E2FA", x: 60, y: 0, w: 55, h: 55, blur: 80, op: 70 },
    { color: "#F7A072", x: 55, y: 60, w: 50, h: 50, blur: 90, op: 60 },
    { color: "#EDDEA4", x: 0, y: 60, w: 60, h: 50, blur: 85, op: 60 },
  ]),
  // Diese Seite: warme Graustufen + Neon-Gelb
  preset(
    "Werkstatt",
    "#F6F5F3",
    12,
    [
      { color: "#E8FE73", x: 50, y: -10, w: 70, h: 70, blur: 100, op: 85 },
      { color: "#D9D5CF", x: -10, y: 40, w: 70, h: 70, blur: 110, op: 70 },
      { color: "#0C0B09", x: 70, y: 70, w: 40, h: 40, blur: 120, op: 18 },
    ],
    {
      motion: {
        playing: false,
        duration: 10,
        drift: 45,
        breathe: 25,
        hue: 0,
        grainFlicker: true,
      },
    }
  ),
  preset("Werkstatt Nacht", "#0A0907", 14, [
    {
      color: "#E8FE73",
      x: 55,
      y: 50,
      w: 60,
      h: 60,
      blur: 120,
      op: 55,
      blend: "screen",
    },
    { color: "#3A3732", x: -10, y: -10, w: 75, h: 70, blur: 110, op: 80 },
    {
      color: "#6B6A3A",
      x: 20,
      y: 60,
      w: 50,
      h: 45,
      blur: 100,
      op: 50,
      blend: "screen",
    },
  ]),
]

export const PRESET_GROUPS: {
  label: { de: string; en: string }
  from: number
  to: number
}[] = [
  { label: { de: "Hell", en: "Light" }, from: 0, to: 6 },
  { label: { de: "Dunkel", en: "Dark" }, from: 6, to: 9 },
  { label: { de: "Kräftig", en: "Vivid" }, from: 9, to: 11 },
  { label: { de: "Diese Seite", en: "This site" }, from: 11, to: 13 },
]

export function clonePreset(i: number): GradientState {
  return structuredClone(PRESETS[i])
}
