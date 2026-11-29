import { useEffect, useState } from 'react'
import { getBookByWorkId, getWorkDescription } from '../services/openLibrary.js'

export default function useBookDetail(workId) {
  const [book, setBook] = useState(null)
  const [details, setDetails] = useState({ description: '', subjects: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!workId) {
      setBook(null)
      setError('Work ID tidak valid.')
      setLoading(false)
      return
    }

    const controller = new AbortController()
    setLoading(true)
    setError(null)

    Promise.all([
      getBookByWorkId(workId, controller.signal),
      getWorkDescription(workId, controller.signal).catch(() => ({
        description: '',
        subjects: [],
      })),
    ])
      .then(([foundBook, workData]) => {
        if (controller.signal.aborted) return
        setBook(foundBook)
        setDetails(workData)
        setLoading(false)
      })
      .catch((fetchError) => {
        if (controller.signal.aborted) return
        setBook(null)
        setError(fetchError.message || 'Gagal memuat buku.')
        setLoading(false)
      })

    return () => controller.abort()
  }, [workId])

  return { book, details, loading, error }
}
