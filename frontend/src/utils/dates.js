const MS_PER_DAY = 24 * 60 * 60 * 1000

// Dates are stored as "YYYY-MM-DD" strings. new Date("2026-08-11") parses
// as UTC midnight, which is the previous day in US time zones, so parse
// the parts manually to get local midnight instead.
export function parseISODate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number)
  return new Date(year, month - 1, day)
}

export function toISODate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

export function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function addDays(date, days) {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

// Rounded so daylight-saving shifts don't produce 2.96 instead of 3.
export function daysFromToday(date) {
  return Math.round((startOfDay(date) - startOfDay(new Date())) / MS_PER_DAY)
}

// getDay() is Sunday = 0 ... Saturday = 6; this returns Monday = 0 ... Sunday = 6.
export function mondayFirstIndex(date) {
  return (date.getDay() + 6) % 7
}
