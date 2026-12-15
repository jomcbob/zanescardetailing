import CalendarDay from "./CalendarDay"
import { mondayFirstIndex, parseISODate } from "../../utils/dates"

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

export default function Calendar({ days, selectedDates, isSelectionFull, onToggleDate }) {
  // Blank cells push the first date under the correct weekday column.
  const leadingBlanks = days.length > 0 ? mondayFirstIndex(parseISODate(days[0].date)) : 0

  return (
    <div className="calendar-scroll">
      <div className="calendar">
        {WEEKDAYS.map((weekday) => (
          <div key={weekday} className="calendar-weekday">{weekday}</div>
        ))}

        {Array.from({ length: leadingBlanks }, (_, i) => (
          <div key={`blank-${i}`} className="calendar-day blank" aria-hidden="true" />
        ))}

        {days.map((day, i) => (
          <CalendarDay
            key={day.date}
            day={day}
            isFirst={i === 0}
            isSelected={selectedDates.includes(day.date)}
            isSelectionFull={isSelectionFull}
            onToggle={onToggleDate}
          />
        ))}
      </div>
    </div>
  )
}

export function CalendarLegend() {
  return (
    <ul className="calendar-legend">
      <li><span className="legend-swatch available" />Available</li>
      <li><span className="legend-swatch selected" />Selected</li>
      <li><span className="legend-swatch unavailable" />Unavailable</li>
    </ul>
  )
}
