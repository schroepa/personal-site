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

/** „12. November 2024“ */
export function formatDate(date: Date): string {
  return longDate.format(date)
}

/** „Nov. 2024“ */
export function formatMonthYear(date: Date): string {
  return monthYear.format(date)
}

/** „2024“ */
export function formatYear(date: Date): string {
  return yearOnly.format(date)
}
