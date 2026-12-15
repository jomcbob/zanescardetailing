import { Link } from "react-router"
import { motion, useScroll, useTransform } from "motion/react"

export default function Hero({ title }) {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 0.25], [0, 60])
  const opacity = useTransform(scrollYProgress, [0, 0.25], [1, 0.3])

  // The outer element runs the entrance animation and the inner one reacts
  // to scrolling, so the two never fight over the same values.
  return (
    <section className="hero">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div className="hero-content" style={{ y, opacity }}>
            <p className="eyebrow">Professional interior car detailing</p>
            <h1>{title}</h1>
            <p className="hero-lead">
              Spotless, refreshed interiors from a local detailer who takes
              pride in the small things.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary button-lg" to="/schedule">
                Book an appointment
              </Link>
              <a className="button button-ghost button-lg" href="#contact">
                Get in touch
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
