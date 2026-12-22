const LOCALE = "de-DE"

const longDate = new Intl.DateTimeFormat(LOCALE, {
  day: "numeric",
  month: "long",
  year: "numeric",
})
const monthYear = new Intl.DateTimeFormat(LOCALE, {
  month: "short",
  year: "numeric",
})
const yearOnly = new Intl.DateTimeFormat(LOCALE, { year: "numeric" })

const longDateEn = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
})

/** „12. November 2024“ bzw. englisch „12 November 2024“ */
export function formatDate(date: Date, lang: "de" | "en" = "de"): string {
  return (lang === "en" ? longDateEn : longDate).format(date)
}

const monthYearEn = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
})

/** „Nov. 2024“ bzw. englisch „Nov 2024“ */
export function formatMonthYear(date: Date, lang: "de" | "en" = "de"): string {
  return (lang === "en" ? monthYearEn : monthYear).format(date)
}

const monthYearLong = new Intl.DateTimeFormat(LOCALE, {
  month: "long",
  year: "numeric",
})
const monthYearLongEn = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
})

/** „November 2024“ (beide Sprachen, Monat ausgeschrieben) */
export function formatMonthYearLong(
  date: Date,
  lang: "de" | "en" = "de"
): string {
  return (lang === "en" ? monthYearLongEn : monthYearLong).format(date)
}

/** „2024“ */
export function formatYear(date: Date): string {
  return yearOnly.format(date)
}
