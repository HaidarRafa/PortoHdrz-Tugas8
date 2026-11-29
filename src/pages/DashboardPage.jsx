import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro.jsx'

export default function DashboardPage() {
  return (
    <section className="page">
      <PageIntro
        title="Perpustakaan pribadi"
        description="Rak buku, bacaan selesai, dan wishlist kamu."
      />

      <div className="placeholder-grid">
        <article className="placeholder-card">
          <h2>Dimiliki</h2>
          <p>Buku yang ada di rak kamu.</p>
        </article>
        <article className="placeholder-card">
          <h2>Dibaca</h2>
          <p>Bacaan yang sudah selesai.</p>
        </article>
        <article className="placeholder-card">
          <h2>Wishlist</h2>
          <p>Buku yang ingin kamu baca.</p>
        </article>
      </div>

      <Link className="text-link" to="/buku">
        Mulai jelajah buku
      </Link>
    </section>
  )
}
