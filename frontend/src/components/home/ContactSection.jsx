import { useState } from "react"
import FloatingInput from "../common/FloatingInput"

const EMPTY_FORM = { name: "", email: "", message: "" }

export default function ContactSection({ phone, email }) {
  const [form, setForm] = useState(EMPTY_FORM)

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    // Not wired up yet: this will send `form` to the backend once a
    // contact endpoint exists.
  }

  return (
    <section id="contact" className="section">
      <div className="container contact-layout">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="contact-title">Get in touch</h2>
          <p className="section-lead">
            Questions about a service or pricing? Send a message and we'll get
            back to you.
          </p>
          <dl className="contact-details">
            <div>
              <dt>Phone</dt>
              <dd><a href={`tel:${phone}`}>{phone}</a></dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd><a href={`mailto:${email}`}>{email}</a></dd>
            </div>
          </dl>
        </div>

        <form className="card contact-form" onSubmit={handleSubmit}>
          <FloatingInput id="contact-name" name="name" label="Name" value={form.name} onChange={updateField} required />
          <FloatingInput id="contact-email" name="email" type="email" label="Email" value={form.email} onChange={updateField} required />
          <FloatingInput id="contact-message" name="message" label="Message" multiline value={form.message} onChange={updateField} required />
          <button className="button button-primary button-lg button-block" type="submit">
            Send message
          </button>
        </form>
      </div>
    </section>
  )
}
