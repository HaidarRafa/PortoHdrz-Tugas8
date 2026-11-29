import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageIntro from '../components/PageIntro.jsx'
import SearchBar from '../components/SearchBar.jsx'
import FilterSelect from '../components/FilterSelect.jsx'
import SortSelect from '../components/SortSelect.jsx'
import BookCard from '../components/BookCard.jsx'
import StateMessage from '../components/StateMessage.jsx'
import Pagination from '../components/Pagination.jsx'
import useBookSearch from '../hooks/useBookSearch.js'
import { PAGE_SIZE } from '../services/openLibrary.js'

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const subject = searchParams.get('subject') || ''
  const sort = searchParams.get('sort') || ''
  const pageParam = Number(searchParams.get('page'))
  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1

  const { books, total, loading, error, refresh } = useBookSearch({ query, subject, sort, page })

  useEffect(() => {
    if (loading || error || total === 0) return
    const totalPages = Math.ceil(total / PAGE_SIZE)
    if (page > totalPages) {
      const next = new URLSearchParams(searchParams)
      next.set('page', String(totalPages))
      setSearchParams(next, { replace: true })
    }
  }, [loading, error, total, page, searchParams, setSearchParams])

  function handleSearch(value) {
    const next = new URLSearchParams(searchParams)
    if (value) next.set('q', value)
    else next.delete('q')
    next.set('page', '1')
    setSearchParams(next, { replace: true })
  }

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    next.set('page', '1')
    setSearchParams(next, { replace: true })
  }

  function handlePageChange(nextPage) {
    const next = new URLSearchParams(searchParams)
    next.set('page', String(nextPage))
    setSearchParams(next)
  }

  const emptyMessage = query.trim()
    ? 'Tidak Ada Buku Ditemukan.'
    : 'Cari Buku Untuk Memulai.'

  return (
    <section className="page">
      <PageIntro title="Jelajah Buku" />

      <div className="toolbar">
        <SearchBar value={query} onChange={handleSearch} />
        <div className="toolbar-filters">
          <FilterSelect value={subject} onChange={(value) => updateParam('subject', value)} />
          <SortSelect value={sort} onChange={(value) => updateParam('sort', value)} />
        </div>
      </div>

      {loading ? <StateMessage variant="loading" message="Memuat Buku..." /> : null}

      {!loading && error ? (
        <StateMessage variant="error" message={error} onRetry={refresh} />
      ) : null}

      {!loading && !error && books.length === 0 ? (
        <StateMessage variant="empty" message={emptyMessage} />
      ) : null}

      {!loading && !error && books.length > 0 ? (
        <>
          <p className="result-count">{total.toLocaleString('id-ID')} Buku Ditemukan</p>
          <div className="book-grid">
            {books.map((book) => (
              <BookCard key={book.workId || book.title} book={book} />
            ))}
          </div>
          <Pagination
            page={page}
            total={total}
            limit={PAGE_SIZE}
            onPageChange={handlePageChange}
          />
        </>
      ) : null}
    </section>
  )
}
