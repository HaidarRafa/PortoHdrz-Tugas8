import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useLibrary } from '../context/LibraryContext.jsx'
import { STATUS } from '../data/seedLibrary.js'

const links = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/buku', label: 'Jelajah' },
  { to: '/koleksi', label: 'Koleksi' },
  { to: '/catatan', label: 'Catatan' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { counts, entries } = useLibrary()
  const totalBooks =
    counts[STATUS.DIMILIKI] + counts[STATUS.DIBACA] + counts[STATUS.WISHLIST]
  const totalNotes = Object.values(entries).reduce(
    (total, entry) =>
      total +
      (typeof entry.catatan === 'string' && entry.catatan.trim() ? 1 : 0) +
      (entry.kutipan || []).length,
    0,
  )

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
              {to === '/koleksi' && totalBooks > 0 ? (
                <span className="nav-count">{totalBooks}</span>
              ) : null}
              {to === '/catatan' && totalNotes > 0 ? (
                <span className="nav-count">{totalNotes}</span>
              ) : null}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
