import { useEffect, useState } from 'react'
import { searchBooks } from '../services/openLibrary.js'

export default function useBookSearch({ query, subject = '', sort = '', page = 1 }) {
  const [books, setBooks] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(Boolean(query.trim()))
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    if (!query.trim()) {
      setBooks([])
      setTotal(0)
      setError(null)
      setLoading(false)
      return () => controller.abort()
    }

    setLoading(true)
    setError(null)

    const timer = window.setTimeout(() => {
      searchBooks({ query, subject, sort, page, signal: controller.signal })
        .then((result) => {
          if (controller.signal.aborted) return
          setBooks(result.books)
          setTotal(result.total)
          setLoading(false)
        })
        .catch((fetchError) => {
          if (controller.signal.aborted) return
          setBooks([])
          setTotal(0)
          setError(fetchError.message || 'Terjadi Kesalahan Saat Memuat Buku.')
          setLoading(false)
        })
    }, 400)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [query, subject, sort, page, attempt])

  function refresh() {
    setAttempt((value) => value + 1)
  }

  return { books, total, loading, error, refresh }
}
