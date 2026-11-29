import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageIntro from '../components/PageIntro.jsx'
import StateMessage from '../components/StateMessage.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import StatusPicker from '../components/StatusPicker.jsx'
import RatingInput from '../components/RatingInput.jsx'
import TraitChips from '../components/TraitChips.jsx'
import QuoteForm from '../components/QuoteForm.jsx'
import QuoteCard from '../components/QuoteCard.jsx'
import useBookDetail from '../hooks/useBookDetail.js'
import { useLibrary } from '../context/LibraryContext.jsx'

export default function BookDetailPage() {
  const { workId } = useParams()
  const { book, details, loading, error } = useBookDetail(workId)
  const { getEntry, syncMeta, setFinishedDate, setCatatan, setTokohFavorit } = useLibrary()
  const [coverFailed, setCoverFailed] = useState(false)
  const entry = getEntry(workId)

  useEffect(() => {
    if (!book) return
    syncMeta(workId, book, details.subjects)
  }, [book, details.subjects, workId, syncMeta])

  if (loading) {
    return (
      <section className="page">
        <PageIntro title="Detail buku" description="Memuat data buku." />
        <StateMessage variant="loading" message="Memuat detail buku..." />
      </section>
    )
  }

  if (error || !book) {
    return (
      <section className="page">
        <PageIntro title="Detail buku" description="Buku tidak ditemukan." />
        <StateMessage variant="error" message={error || 'Buku tidak ditemukan.'} />
        <Link className="text-link" to="/buku">
          Kembali ke jelajah
        </Link>
      </section>
    )
  }

  const meta = entry.meta || {
    title: book.title,
    authors: book.authors,
    year: book.year,
    coverUrl: book.coverUrl,
  }
  const showCover = meta.coverUrl && !coverFailed

  return (
    <section className="page">
      <PageIntro title={meta.title} description={meta.authors.join(', ') || 'Penulis tidak diketahui'} />

      <div className="detail-layout">
        <aside className="detail-side">
          {showCover ? (
            <img
              className="detail-cover"
              src={meta.coverUrl}
              alt={`Sampul ${meta.title}`}
              onError={() => setCoverFailed(true)}
            />
          ) : (
            <div className="detail-cover detail-cover-empty" aria-hidden="true">
              {meta.title.charAt(0)}
            </div>
          )}

          <dl className="detail-facts">
            <div>
              <dt>Tahun</dt>
              <dd>{meta.year || '—'}</dd>
            </div>
            <div>
              <dt>Rating Open Library</dt>
              <dd>{book.rating ? book.rating.toFixed(1) : '—'}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                <StatusBadge status={entry.status} />
              </dd>
            </div>
          </dl>

          <a
            className="text-link"
            href={`https://openlibrary.org/works/${book.workId}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Lihat di Open Library
          </a>
        </aside>

        <div className="detail-main">
          <section className="detail-panel">
            <h2>Status koleksi</h2>
            <StatusPicker workId={workId} status={entry.status} />
          </section>

          <section className="detail-panel">
            <h2>Rating personal</h2>
            <RatingInput workId={workId} rating={entry.rating} />
          </section>

          <section className="detail-panel">
            <h2>Catatan cepat</h2>
            <div className="form-row">
              <label htmlFor="finished-date">Selesai dibaca</label>
              <input
                id="finished-date"
                type="date"
                value={entry.selesaiDibaca}
                onChange={(event) => setFinishedDate(workId, event.target.value)}
              />
            </div>
            <div className="form-row">
              <label htmlFor="favorite-character">Tokoh favorit</label>
              <input
                id="favorite-character"
                value={entry.tokohFavorit}
                placeholder="Nama tokoh"
                onChange={(event) => setTokohFavorit(workId, event.target.value)}
              />
            </div>
            <div className="form-row">
              <label htmlFor="quick-note">Catatan</label>
              <textarea
                id="quick-note"
                rows={3}
                value={entry.catatan}
                placeholder="Catatan singkat..."
                onChange={(event) => setCatatan(workId, event.target.value)}
              />
            </div>
          </section>

          <section className="detail-panel">
            <h2>Ciri khas</h2>
            <TraitChips workId={workId} traits={entry.ciriKhas} />
          </section>

          {details.description ? (
            <section className="detail-panel">
              <h2>Sinopsis</h2>
              <p className="description">{details.description}</p>
            </section>
          ) : null}

          <section className="detail-panel">
            <h2>Kutipan</h2>
            <QuoteForm workId={workId} />
            <div className="quote-list">
              {entry.kutipan.length ? (
                entry.kutipan.map((quote) => (
                  <QuoteCard key={quote.id} workId={workId} quote={quote} />
                ))
              ) : (
                <p className="muted-text">Belum ada kutipan.</p>
              )}
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}
