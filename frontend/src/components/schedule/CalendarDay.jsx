import { parseISODate } from "../../utils/dates"
import { isBookable } from "../../utils/scheduling"

export default function CalendarDay({ day, isFirst, isSelected, isSelectionFull, onToggle }) {
  const date = parseISODate(day.date)
  const bookable = isBookable(day)
  const showMonth = isFirst || date.getDate() === 1
  const fullLabel = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  })

  const className = [
    "calendar-day",
    bookable ? "available" : "unavailable",
    isSelected && "selected",
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <button
      type="button"
      className={className}
      disabled={!bookable || (isSelectionFull && !isSelected)}
      aria-pressed={isSelected}
      aria-label={bookable ? fullLabel : `${fullLabel}, unavailable`}
      onClick={() => onToggle(day.date)}
    >
      <span className="calendar-day-number">
        {showMonth && date.toLocaleDateString("en-US", { month: "short" }) + " "}
        {date.getDate()}
      </span>

      {day.appointments.length > 0 && (
        <ul className="appointments">
          {day.appointments.map((appointment) => (
            <li key={appointment.id}>{appointment.name}</li>
          ))}
        </ul>
      )}
    </button>
  )
}
