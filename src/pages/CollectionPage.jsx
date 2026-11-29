import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageIntro from '../components/PageIntro.jsx'
import StatusFilter from '../components/StatusFilter.jsx'
import CollectionSortSelect from '../components/CollectionSortSelect.jsx'
import CollectionCard from '../components/CollectionCard.jsx'
import StateMessage from '../components/StateMessage.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import { STATUS_LABELS } from '../data/seedLibrary.js'

export default function CollectionPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const status = searchParams.get('status') || ''
  const sort = searchParams.get('sort') || ''
  const { entries } = useLibrary()

  const books = useMemo(() => {
    const list = Object.entries(entries).filter(
      ([, entry]) => !status || entry.status === status,
    )

    if (sort === 'title') {
      list.sort(([, a], [, b]) =>
        (a.meta?.title || '').localeCompare(b.meta?.title || ''),
      )
    }

    if (sort === 'new' || sort === 'old') {
      list.sort(([, a], [, b]) => {
        const yearA = a.meta?.year || 0
        const yearB = b.meta?.year || 0
        return sort === 'new' ? yearB - yearA : yearA - yearB
      })
    }

    if (sort === 'rating') {
      list.sort(([, a], [, b]) => (b.rating || 0) - (a.rating || 0))
    }

    return list
  }, [entries, status, sort])

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    setSearchParams(next, { replace: true })
  }

  const label = STATUS_LABELS[status]?.toLowerCase() || 'dalam koleksi'

  return (
    <section className="page">
      <PageIntro title="Koleksi saya" description="Semua buku yang kamu simpan." />

      <div className="toolbar">
        <StatusFilter value={status} onChange={(value) => updateParam('status', value)} />
        <div className="toolbar-filters">
          <CollectionSortSelect value={sort} onChange={(value) => updateParam('sort', value)} />
        </div>
      </div>

      {books.length ? (
        <>
          <p className="result-count">
            {books.length} buku {label}
          </p>
          <div className="book-grid">
            {books.map(([workId, entry]) => (
              <CollectionCard key={workId} workId={workId} entry={entry} />
            ))}
          </div>
        </>
      ) : (
        <>
          <StateMessage variant="empty" message="Belum ada buku di koleksi ini." />
          <Link className="text-link" to="/buku">
            Jelajahi buku
          </Link>
        </>
      )}
    </section>
  )
}
