import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Si estamos en home hace scroll, si no redirige a /#seccion
  function navLink(section) {
    return isHome ? `#${section}` : `/#${section}`
  }

  const linkClass = "text-amber-100 hover:text-amber-400 transition font-medium"

  return (
    <nav
      className="fixed top-0 w-full z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(26, 10, 0, 0.85)' : '#1a0a00',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.4)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo — siempre lleva al home */}
        <Link to="/" className="flex items-center gap-2 no-underline">
          <span className="text-2xl">&#9749;</span>
          <span className="font-display text-white font-bold text-xl tracking-wide">
            Café Colombia
          </span>
        </Link>

        {/* Desktop menu */}
        <ul className="hidden md:flex gap-8 items-center">
          <li><a href={navLink('inicio')}   className={linkClass}>Inicio</a></li>
          <li><a href={navLink('galeria')}  className={linkClass}>Galería</a></li>
          <li><a href={navLink('nosotros')} className={linkClass}>Nosotros</a></li>
          <li>
            <Link
              to="/contactar"
              className="bg-amber-600 hover:bg-amber-500 text-white px-5 py-2 rounded-full font-semibold transition-all duration-300 hover:scale-105"
            >
              Contactar
            </Link>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition"
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 py-4 flex flex-col gap-2 animate-fade-in"
          style={{ background: 'rgba(26, 10, 0, 0.97)', borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          <a href={navLink('inicio')}   onClick={() => setMenuOpen(false)} className={`${linkClass} py-2 border-b border-white/5`}>Inicio</a>
          <a href={navLink('galeria')}  onClick={() => setMenuOpen(false)} className={`${linkClass} py-2 border-b border-white/5`}>Galería</a>
          <a href={navLink('nosotros')} onClick={() => setMenuOpen(false)} className={`${linkClass} py-2 border-b border-white/5`}>Nosotros</a>
          <Link
            to="/contactar"
            onClick={() => setMenuOpen(false)}
            className="bg-amber-600 hover:bg-amber-500 text-white px-5 py-3 rounded-full font-semibold transition text-center mt-2"
          >
            Contactar
          </Link>
        </div>
      )}
    </nav>
  )
}
