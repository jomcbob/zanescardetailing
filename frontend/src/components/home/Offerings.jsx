import { motion } from "motion/react"

export default function Offerings({ offerings }) {
  return (
    <section id="services" className="section section-muted">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Why choose us</p>
          <h2>What we offer</h2>
          <p className="section-lead">
            Careful, thorough work and a booking process that fits around your week.
          </p>
        </div>

        <ul className="offerings">
          {offerings.map((offering, i) => (
            <motion.li
              key={offering}
              className="card offering-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <span className="offering-icon">
                <img src="/check.svg" alt="" width={18} height={18} />
              </span>
              <span>{offering}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
