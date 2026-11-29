import PageIntro from '../components/PageIntro.jsx'
import ProjectSummary from '../components/ProjectSummary.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import { STATUS } from '../data/seedLibrary.js'

export default function DashboardPage() {
  const { counts } = useLibrary()

  const cards = [
    {
      label: 'Dimiliki',
      value: counts[STATUS.DIMILIKI],
      description: 'Buku Di Rak Kamu',
    },
    {
      label: 'Dibaca',
      value: counts[STATUS.DIBACA],
      description: 'Bacaan Selesai',
    },
    {
      label: 'Wishlist',
      value: counts[STATUS.WISHLIST],
      description: 'Daftar Wishlist',
    },
  ]

  return (
    <section className="page">
      <PageIntro title="Perpustakaan Pribadi" />

      <div className="placeholder-grid">
        {cards.map((card) => (
          <article className="placeholder-card" key={card.label}>
            <strong className="stat-number">{card.value}</strong>
            <h2>{card.label}</h2>
            <p>{card.description}</p>
          </article>
        ))}
      </div>

      <ProjectSummary />
    </section>
  )
}
