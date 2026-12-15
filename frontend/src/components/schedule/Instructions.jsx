import { MAX_SELECTED_DATES, MIN_DAYS_NOTICE } from "../../utils/scheduling"

const STEPS = [
  {
    title: "Pick your dates",
    body: (
      <>
        Choose <strong>up to {MAX_SELECTED_DATES} dates</strong> that work for
        you, at least <strong>{MIN_DAYS_NOTICE} days</strong> from today.
      </>
    ),
  },
  {
    title: "Add your details",
    body: (
      <>
        Leave your <strong>name and email</strong> so we know who to contact.
      </>
    ),
  },
  {
    title: "We confirm by email",
    body: <>We'll email you to confirm which date works best for both of us.</>,
  },
]

export default function Instructions() {
  return (
    <ol className="steps" aria-label="How it works">
      {STEPS.map((step, i) => (
        <li key={step.title} className="card step">
          <span className="step-number" aria-hidden="true">{i + 1}</span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
