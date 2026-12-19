export interface ExportFormat {
  id: string
  w: number
  h: number
  label: { de: string; en: string }
  group: "web" | "social" | "wallpaper" | "basic"
}

export const FORMATS: ExportFormat[] = [
  {
    id: "blog",
    w: 2100,
    h: 900,
    group: "web",
    label: { de: "Blog-Cover 21:9", en: "Blog cover 21:9" },
  },
  {
    id: "og",
    w: 1200,
    h: 630,
    group: "web",
    label: { de: "OG-Image", en: "OG image" },
  },
  {
    id: "hd",
    w: 1920,
    h: 1080,
    group: "web",
    label: { de: "Full HD 16:9", en: "Full HD 16:9" },
  },
  {
    id: "yt",
    w: 1280,
    h: 720,
    group: "social",
    label: { de: "YouTube-Thumbnail", en: "YouTube thumbnail" },
  },
  {
    id: "li",
    w: 1584,
    h: 396,
    group: "social",
    label: { de: "LinkedIn-Banner", en: "LinkedIn banner" },
  },
  {
    id: "x",
    w: 1500,
    h: 500,
    group: "social",
    label: { de: "X-Header", en: "X header" },
  },
  {
    id: "ig",
    w: 1080,
    h: 1350,
    group: "social",
    label: { de: "Instagram-Post 4:5", en: "Instagram post 4:5" },
  },
  {
    id: "story",
    w: 1080,
    h: 1920,
    group: "social",
    label: { de: "Story 9:16", en: "Story 9:16" },
  },
  {
    id: "sq",
    w: 1200,
    h: 1200,
    group: "basic",
    label: { de: "Quadrat 1:1", en: "Square 1:1" },
  },
  {
    id: "32",
    w: 1500,
    h: 1000,
    group: "basic",
    label: { de: "Foto 3:2", en: "Photo 3:2" },
  },
  {
    id: "qhd",
    w: 2560,
    h: 1440,
    group: "wallpaper",
    label: { de: "Desktop 1440p", en: "Desktop 1440p" },
  },
  {
    id: "5k",
    w: 5120,
    h: 2880,
    group: "wallpaper",
    label: { de: "Desktop 5K", en: "Desktop 5K" },
  },
  {
    id: "phone",
    w: 1290,
    h: 2796,
    group: "wallpaper",
    label: { de: "Handy-Wallpaper", en: "Phone wallpaper" },
  },
]

export const FORMAT_GROUPS: Record<
  ExportFormat["group"],
  { de: string; en: string }
> = {
  web: { de: "Web", en: "Web" },
  social: { de: "Social", en: "Social" },
  basic: { de: "Basis", en: "Basic" },
  wallpaper: { de: "Wallpaper", en: "Wallpaper" },
}

export const MAX_EXPORT_SIDE = 8192
