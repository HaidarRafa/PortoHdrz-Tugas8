import { useState } from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'

export default function BookCard({ book }) {
  const { getEntry } = useLibrary()
  const [coverFailed, setCoverFailed] = useState(false)
  const showCover = book.coverUrl && !coverFailed
  const entry = getEntry(book.workId)

  return (
    <Link className="book-card" to={`/buku/${book.workId}`}>
      <div className="book-cover-wrap">
        {showCover ? (
          <img
            className="book-cover"
            src={book.coverUrl}
            alt={`Sampul ${book.title}`}
            loading="lazy"
            onError={() => setCoverFailed(true)}
          />
        ) : (
          <div className="book-cover book-cover-empty" aria-hidden="true">
            <span>{book.title.charAt(0)}</span>
          </div>
        )}
      </div>

      <div className="book-info">
        <h2 className="book-title">{book.title}</h2>
        <p className="book-author">
          {book.authors.length ? book.authors.join(', ') : 'Penulis tidak diketahui'}
        </p>
        <div className="book-meta">
          <StatusBadge status={entry.status} />
          {book.year ? <span>{book.year}</span> : null}
          {book.rating ? <span>Rating {book.rating.toFixed(1)}</span> : null}
        </div>
      </div>
    </Link>
  )
}
