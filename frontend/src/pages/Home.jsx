import SiteHeader from "../components/common/SiteHeader"
import SiteFooter from "../components/common/SiteFooter"
import Hero from "../components/home/Hero"
import Offerings from "../components/home/Offerings"
import ReviewCarousel from "../components/home/ReviewCarousel"
import ScheduleCallToAction from "../components/home/ScheduleCallToAction"
import ContactSection from "../components/home/ContactSection"
import { BUSINESS, OFFERINGS } from "../data/business"
import { getApprovedReviews } from "../data/reviews"
import "../styles/home.css"

export default function Home() {
  return (
    <>
      <SiteHeader name={BUSINESS.name} variant="overlay" />
      <main>
        <Hero title={BUSINESS.name} />
        <Offerings offerings={OFFERINGS} />
        <ReviewCarousel reviews={getApprovedReviews()} />
        <ScheduleCallToAction />
        <ContactSection phone={BUSINESS.phone} email={BUSINESS.email} />
      </main>
      <SiteFooter name={BUSINESS.name} />
    </>
  )
}
