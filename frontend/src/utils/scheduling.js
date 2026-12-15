import { daysFromToday, parseISODate } from "./dates"

export const MIN_DAYS_NOTICE = 3
export const MAX_APPOINTMENTS_PER_DAY = 2
export const MAX_SELECTED_DATES = 3

export const isBookable = (day) =>
  day.isOpen && day.appointments.length < MAX_APPOINTMENTS_PER_DAY

export const meetsMinimumNotice = (day) =>
  daysFromToday(parseISODate(day.date)) >= MIN_DAYS_NOTICE
