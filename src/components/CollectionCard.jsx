import { useState } from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge.jsx'

export default function CollectionCard({ workId, entry }) {
  const [coverFailed, setCoverFailed] = useState(false)
  const meta = entry.meta || {}
  const title = meta.title || workId
  const authors = Array.isArray(meta.authors) ? meta.authors : []
  const showCover = meta.coverUrl && !coverFailed
  const catatan = typeof entry.catatan === 'string' ? entry.catatan.trim() : ''

  return (
    <Link className="collection-card" to={`/buku/${workId}`}>
      <div className="collection-cover-wrap">
        {showCover ? (
          <img
            className="book-cover"
            src={meta.coverUrl}
            alt={`Sampul ${title}`}
            loading="lazy"
            onError={() => setCoverFailed(true)}
          />
        ) : (
          <div className="book-cover book-cover-empty" aria-hidden="true">
            <span>{title.charAt(0)}</span>
          </div>
        )}
      </div>

      <div className="collection-info">
        <div className="collection-topline">
          <StatusBadge status={entry.status} />
          {entry.selesaiDibaca ? <span>{entry.selesaiDibaca}</span> : null}
        </div>

        <h2 className="book-title">{title}</h2>
        <p className="book-author">
          {authors.length ? authors.join(', ') : 'Penulis tidak diketahui'}
        </p>

        <div className="collection-meta">
          <span className={entry.rating ? 'personal-rating' : 'muted-text'}>
            {entry.rating ? '★'.repeat(entry.rating) : 'Belum dinilai'}
          </span>
          {meta.year ? <span>{meta.year}</span> : null}
          {entry.kutipan?.length ? <span>{entry.kutipan.length} kutipan</span> : null}
        </div>

        {catatan ? <p className="collection-note">{catatan}</p> : null}
      </div>
    </Link>
  )
}
