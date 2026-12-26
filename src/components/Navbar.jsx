import { useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import '../styles/navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu}>
          <img src="/logo.png" alt="" className="brand-logo" />
          <span className="brand-copy">
            <strong>Movie Explorer</strong>
            <small>YOUR NEXT STORY STARTS HERE</small>
          </span>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`nav-links ${open ? 'nav-links-open' : ''}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#popular" onClick={closeMenu}>Popular Movies</a>
          <a href="#about" onClick={closeMenu}>About</a>
        </div>
        <a className="nav-cta" href="#popular" onClick={closeMenu}>
          Start exploring <ArrowRight size={15} />
        </a>
      </nav>
    </header>
  )
}
