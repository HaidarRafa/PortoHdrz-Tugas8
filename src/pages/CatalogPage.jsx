import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageIntro from '../components/PageIntro.jsx'
import SearchBar from '../components/SearchBar.jsx'
import BookCard from '../components/BookCard.jsx'
import StateMessage from '../components/StateMessage.jsx'
import useBookSearch from '../hooks/useBookSearch.js'
import { DEFAULT_QUERY } from '../services/openLibrary.js'

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? DEFAULT_QUERY
  const pageParam = Number(searchParams.get('page'))
  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1

  const { books, total, loading, error, refresh } = useBookSearch({ query, page })

  useEffect(() => {
    if (searchParams.has('q')) return
    setSearchParams({ q: DEFAULT_QUERY, page: '1' }, { replace: true })
  }, [searchParams, setSearchParams])

  function handleSearch(value) {
    const next = new URLSearchParams(searchParams)
    next.set('q', value)
    next.set('page', '1')
    setSearchParams(next, { replace: true })
  }

  return (
    <section className="page">
      <PageIntro title="Jelajah buku" description="Cari buku dari Open Library." />

      <div className="toolbar">
        <SearchBar value={query} onChange={handleSearch} />
      </div>

      {loading ? <StateMessage variant="loading" message="Memuat buku..." /> : null}

      {!loading && error ? (
        <StateMessage variant="error" message={error} onRetry={refresh} />
      ) : null}

      {!loading && !error && books.length === 0 ? (
        <StateMessage variant="empty" message="Tidak ada buku ditemukan." />
      ) : null}

      {!loading && !error && books.length > 0 ? (
        <>
          <p className="result-count">{total.toLocaleString('id-ID')} buku ditemukan</p>
          <div className="book-grid">
            {books.map((book) => (
              <BookCard key={book.workId || book.title} book={book} />
            ))}
          </div>
        </>
      ) : null}
    </section>
  )
}
