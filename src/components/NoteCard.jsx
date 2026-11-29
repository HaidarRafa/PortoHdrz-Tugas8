import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge.jsx'

export default function NoteCard({ workId, entry }) {
  const meta = entry.meta || {}
  const title = meta.title || workId
  const authors = Array.isArray(meta.authors) ? meta.authors : []

  return (
    <article className="note-card">
      <div className="note-header">
        <Link className="note-book-link" to={`/buku/${workId}`}>
          {title}
        </Link>
        <StatusBadge status={entry.status} />
      </div>

      <p className="book-author">
            {authors.length ? authors.join(', ') : 'Penulis Tidak Diketahui'}

      </p>

      <div className="note-facts">
        {entry.rating ? <span>Rating {entry.rating}/5</span> : null}
        {entry.selesaiDibaca ? <span>Selesai {entry.selesaiDibaca}</span> : null}
        {entry.tokohFavorit ? <span>Tokoh: {entry.tokohFavorit}</span> : null}
      </div>

      {entry.catatan ? <p className="note-body">{entry.catatan}</p> : null}
    </article>
  )
}
