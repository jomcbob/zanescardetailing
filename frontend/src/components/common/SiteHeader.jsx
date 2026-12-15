import { Link } from "react-router"

// `overlay` sits transparently on top of the home page hero image;
// `solid` is the plain white bar used on other pages.
export default function SiteHeader({ name, variant = "solid" }) {
  return (
    <header className={`site-header ${variant}`}>
      <div className="container site-header-inner">
        <Link to="/" className="brand">{name}</Link>
        <nav aria-label="Main" className="site-nav">
          <ul className="nav-links">
            <li><a href="/#services">Services</a></li>
            <li><a href="/#reviews">Reviews</a></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>
        </nav>
        <Link to="/schedule" className="button button-primary">Book now</Link>
      </div>
    </header>
  )
}
