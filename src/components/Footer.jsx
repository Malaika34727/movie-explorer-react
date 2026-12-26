import { ArrowRight, ArrowUpRight, Clapperboard } from 'lucide-react'
import '../styles/footer.css'

export default function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-glow" aria-hidden="true" />
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="footer-brand-link" href="#home">
              <img src="/logo.png" alt="" className="footer-logo" />
              <span>Movie <strong>Explorer</strong></span>
            </a>
            <p>Your next unforgettable story is just one search away.</p>
          </div>
          <div className="footer-navigation">
            <p className="footer-label">Discover</p>
            <a href="#home">Home</a>
            <a href="#popular">Popular movies <ArrowRight size={13} /></a>
            <a href="#home">Search films <ArrowRight size={13} /></a>
          </div>
          <div className="footer-note">
            <span className="footer-note-icon"><Clapperboard size={18} /></span>
            <p className="footer-label">Made for movie lovers</p>
            <p>Explore stories, find new favourites, and let the next film night choose itself.</p>
            <a href="#popular">Browse the collection <ArrowUpRight size={14} /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="copyright">© {new Date().getFullYear()} Movie Explorer</p>
          <p className="disclaimer">
            This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
          <a className="back-to-top" href="#home" aria-label="Back to top">
            Back to top <span>↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
