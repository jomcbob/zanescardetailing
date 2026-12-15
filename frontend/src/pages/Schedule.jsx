import { useMemo, useState } from "react"
import { Link } from "react-router"
import SiteHeader from "../components/common/SiteHeader"
import SiteFooter from "../components/common/SiteFooter"
import FloatingInput from "../components/common/FloatingInput"
import Instructions from "../components/schedule/Instructions"
import Calendar, { CalendarLegend } from "../components/schedule/Calendar"
import { BUSINESS } from "../data/business"
import { getMockAvailability } from "../data/availability"
import { MAX_SELECTED_DATES, meetsMinimumNotice } from "../utils/scheduling"
import "../styles/schedule.css"

export default function Schedule() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [selectedDates, setSelectedDates] = useState([])

  const days = useMemo(() => getMockAvailability().filter(meetsMinimumNotice), [])
  const isSelectionFull = selectedDates.length >= MAX_SELECTED_DATES

  const toggleDate = (date) => {
    setSelectedDates((current) => {
      if (current.includes(date)) return current.filter((d) => d !== date)
      if (current.length >= MAX_SELECTED_DATES) return current
      return [...current, date]
    })
  }

  return (
    <div className="schedule-page">
      <SiteHeader name={BUSINESS.name} />

      <main className="container schedule-main">
        <div className="page-heading">
          <Link className="back-link" to="/">
            <img src="/left-arrow.svg" alt="" width={16} height={16} />
            Back to home
          </Link>
          <p className="eyebrow">Book an appointment</p>
          <h1>Request a date</h1>
          <p className="section-lead">
            Tell us when works for you and we'll confirm the best fit by email.
          </p>
        </div>

        <Instructions />

        <section className="card schedule-panel" aria-labelledby="details-heading">
          <h2 id="details-heading" className="panel-title">Your details</h2>
          <div className="contact-fields">
            <FloatingInput id="schedule-name" label="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <FloatingInput id="schedule-email" type="email" label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
        </section>

        <section className="card schedule-panel" aria-labelledby="dates-heading">
          <div className="panel-header">
            <h2 id="dates-heading" className="panel-title">Choose your dates</h2>
            <CalendarLegend />
          </div>

          <p className="selection-status" aria-live="polite">
            <strong>{selectedDates.length} of {MAX_SELECTED_DATES}</strong> dates selected
            {isSelectionFull && ". Unselect one to pick a different date."}
          </p>

          <Calendar
            days={days}
            selectedDates={selectedDates}
            isSelectionFull={isSelectionFull}
            onToggleDate={toggleDate}
          />
        </section>
      </main>

      <SiteFooter name={BUSINESS.name} />
    </div>
  )
}
