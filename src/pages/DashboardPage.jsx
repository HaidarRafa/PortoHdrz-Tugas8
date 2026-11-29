import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import { STATUS } from '../data/seedLibrary.js'

export default function DashboardPage() {
  const { counts } = useLibrary()

  const cards = [
    {
      label: 'Dimiliki',
      value: counts[STATUS.DIMILIKI],
      description: 'Buku yang ada di rak kamu.',
    },
    {
      label: 'Dibaca',
      value: counts[STATUS.DIBACA],
      description: 'Bacaan yang sudah selesai.',
    },
    {
      label: 'Wishlist',
      value: counts[STATUS.WISHLIST],
      description: 'Buku yang ingin kamu baca.',
    },
  ]

  return (
    <section className="page">
      <PageIntro
        title="Perpustakaan pribadi"
        description="Rak buku, bacaan selesai, dan wishlist kamu."
      />

      <div className="placeholder-grid">
        {cards.map((card) => (
          <article className="placeholder-card" key={card.label}>
            <strong className="stat-number">{card.value}</strong>
            <h2>{card.label}</h2>
            <p>{card.description}</p>
          </article>
        ))}
      </div>

      <div className="dashboard-links">
        <Link className="text-link" to="/buku">
          Jelajah buku
        </Link>
        <Link className="text-link" to="/koleksi">
          Lihat koleksi
        </Link>
        <Link className="text-link" to="/catatan">
          Buka catatan
        </Link>
      </div>
    </section>
  )
}
