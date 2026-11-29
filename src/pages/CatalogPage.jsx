import PageIntro from '../components/PageIntro.jsx'

export default function CatalogPage() {
  return (
    <section className="page">
      <PageIntro title="Jelajah buku" description="Cari buku dari Open Library." />
      <div className="placeholder-card placeholder-line">
        <p>Pencarian, filter, sort, dan pagination akan ditambahkan berikutnya.</p>
      </div>
    </section>
  )
}
