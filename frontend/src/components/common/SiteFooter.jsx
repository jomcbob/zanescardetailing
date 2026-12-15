export default function SiteFooter({ name }) {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <span>© {new Date().getFullYear()} {name}</span>
        <span>Interior car detailing</span>
      </div>
    </footer>
  )
}
