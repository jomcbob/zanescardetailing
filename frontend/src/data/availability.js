import { addDays, startOfDay, toISODate } from "../utils/dates"

const MOCK_CUSTOMERS = [
  "John Doe", "Jane Smith", "Michael Brown", "Sarah Wilson", "David Johnson",
  "Emily Davis", "Chris Miller", "Jessica Taylor", "Robert Anderson", "Daniel Thomas",
]

// Builds fake availability starting today so the calendar always has
// something to show. Replace with an API call once the backend exists.
// Shape of each day: { date: "YYYY-MM-DD", isOpen, appointments: [{ id, name }] }
export function getMockAvailability(numberOfDays = 35) {
  const today = startOfDay(new Date())
  let appointmentId = 0

  return Array.from({ length: numberOfDays }, (_, i) => {
    const date = addDays(today, i)
    // Closed Sundays plus the odd day off; most open days have 0–1 bookings
    // and every so often a day is fully booked.
    const isOpen = date.getDay() !== 0 && i % 11 !== 6
    const bookedCount = !isOpen ? 0 : i % 9 === 4 ? 2 : i % 2

    const appointments = Array.from({ length: bookedCount }, () => {
      appointmentId += 1
      return {
        id: appointmentId,
        name: MOCK_CUSTOMERS[appointmentId % MOCK_CUSTOMERS.length],
      }
    })

    return { date: toISODate(date), isOpen, appointments }
  })
}
