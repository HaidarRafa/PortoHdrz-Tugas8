import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/buku', label: 'Jelajah' },
  { to: '/koleksi', label: 'Koleksi' },
  { to: '/catatan', label: 'Catatan' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink to="/" className="brand" onClick={() => setMenuOpen(false)}>
          Hirafa Library
        </NavLink>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Tutup' : 'Menu'}
        </button>

        <nav
          id="main-nav"
          className={`main-nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Navigasi utama"
        >
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
