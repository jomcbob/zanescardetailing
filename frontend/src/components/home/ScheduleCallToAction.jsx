import { Link } from "react-router"

export default function ScheduleCallToAction() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <h2>Ready for a cleaner car?</h2>
          <p>Pick a few dates that work for you and we'll confirm by email.</p>
        </div>
        <Link className="button button-primary button-lg" to="/schedule">
          Schedule an appointment
        </Link>
      </div>
    </section>
  )
}
