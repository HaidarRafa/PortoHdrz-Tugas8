import { useParams } from 'react-router-dom'
import PageIntro from '../components/PageIntro.jsx'

export default function BookDetailPage() {
  const { workId } = useParams()

  return (
    <section className="page">
      <PageIntro title="Detail buku" description="Informasi lengkap satu buku." />
      <div className="placeholder-card placeholder-line">
        <span className="status-line">
          Work ID: <code>{workId}</code>
        </span>
      </div>
    </section>
  )
}
