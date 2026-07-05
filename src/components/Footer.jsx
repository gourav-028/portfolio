import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="footer__mark">{profile.initials}</span>
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React + Vite.
        </p>
        <a href="#top" className="footer__top">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
