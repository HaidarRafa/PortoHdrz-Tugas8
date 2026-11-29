import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro.jsx'

export default function NotFoundPage() {
  return (
    <section className="page">
      <PageIntro title="Halaman tidak ditemukan" description="Alamat ini tidak ada." />
      <Link className="text-link" to="/">
        Kembali ke beranda
      </Link>
    </section>
  )
}
