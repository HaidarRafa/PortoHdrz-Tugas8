import PageIntro from '../components/PageIntro.jsx'

export default function CollectionPage() {
  return (
    <section className="page">
      <PageIntro title="Koleksi saya" description="Semua buku yang kamu simpan." />
      <div className="placeholder-card placeholder-line">
        <p>Daftar koleksi per status akan ditampilkan di sini.</p>
      </div>
    </section>
  )
}
