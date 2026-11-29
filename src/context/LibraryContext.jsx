import { createContext, useCallback, useContext, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'
import {
  createEmptyEntry,
  SEED_LIBRARY,
  STATUS,
  STORAGE_KEY,
} from '../data/seedLibrary.js'

const LibraryContext = createContext(null)

function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return String(Date.now())
}

function normalizeTraits(subjects) {
  const seen = new Set()
  const result = []

  subjects.forEach((subject) => {
    if (typeof subject !== 'string' || result.length >= 3) return
    const clean = subject.trim().replace(/\s+/g, ' ')
    if (!clean) return

    const short = clean.length > 24 ? `${clean.slice(0, 24)}…` : clean
    const key = short.toLowerCase()
    if (seen.has(key)) return

    seen.add(key)
    result.push(short)
  })

  return result
}

export function LibraryProvider({ children }) {
  const [entries, setEntries] = useLocalStorage(STORAGE_KEY, SEED_LIBRARY)

  const updateEntry = useCallback(
    (workId, updater) => {
      setEntries((current) => {
        const existing = current[workId] || createEmptyEntry()
        return { ...current, [workId]: updater(existing) }
      })
    },
    [setEntries],
  )

  const getEntry = useCallback(
    (workId) => entries[workId] || createEmptyEntry(),
    [entries],
  )

  const setStatus = useCallback(
    (workId, status) => updateEntry(workId, (entry) => ({ ...entry, status })),
    [updateEntry],
  )

  const setRating = useCallback(
    (workId, rating) => updateEntry(workId, (entry) => ({ ...entry, rating })),
    [updateEntry],
  )

  const setFinishedDate = useCallback(
    (workId, selesaiDibaca) => updateEntry(workId, (entry) => ({ ...entry, selesaiDibaca })),
    [updateEntry],
  )

  const setCatatan = useCallback(
    (workId, catatan) => updateEntry(workId, (entry) => ({ ...entry, catatan })),
    [updateEntry],
  )

  const setTokohFavorit = useCallback(
    (workId, tokohFavorit) => updateEntry(workId, (entry) => ({ ...entry, tokohFavorit })),
    [updateEntry],
  )

  const setCiriKhas = useCallback(
    (workId, ciriKhas) => updateEntry(workId, (entry) => ({ ...entry, ciriKhas })),
    [updateEntry],
  )

  const syncMeta = useCallback(
    (workId, book, subjects = []) => {
      updateEntry(workId, (entry) => ({
        ...entry,
        meta: {
          title: book.title,
          authors: book.authors,
          year: book.year,
          coverUrl: book.coverUrl,
        },
        ciriKhas: entry.ciriKhas.length
          ? entry.ciriKhas
          : normalizeTraits(subjects.length ? subjects : book.subjects),
      }))
    },
    [updateEntry],
  )

  const addKutipan = useCallback(
    (workId, kutipan) => {
      updateEntry(workId, (entry) => ({
        ...entry,
        kutipan: [
        ...entry.kutipan,
        { ...kutipan, id: createId(), createdAt: Date.now() },
      ],
      }))
    },
    [updateEntry],
  )

  const removeKutipan = useCallback(
    (workId, id) => {
      updateEntry(workId, (entry) => ({
        ...entry,
        kutipan: entry.kutipan.filter((quote) => quote.id !== id),
      }))
    },
    [updateEntry],
  )

  const counts = useMemo(() => {
    const result = {
      [STATUS.DIMILIKI]: 0,
      [STATUS.DIBACA]: 0,
      [STATUS.WISHLIST]: 0,
    }

    Object.values(entries).forEach((entry) => {
      if (result[entry.status] !== undefined) result[entry.status] += 1
    })

    return result
  }, [entries])

  const value = useMemo(
    () => ({
      entries,
      counts,
      getEntry,
      setStatus,
      setRating,
      setFinishedDate,
      setCatatan,
      setTokohFavorit,
      setCiriKhas,
      syncMeta,
      addKutipan,
      removeKutipan,
    }),
    [
      entries,
      counts,
      getEntry,
      setStatus,
      setRating,
      setFinishedDate,
      setCatatan,
      setTokohFavorit,
      setCiriKhas,
      syncMeta,
      addKutipan,
      removeKutipan,
    ],
  )

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>
}

export function useLibrary() {
  const context = useContext(LibraryContext)
  if (!context) {
    throw new Error('useLibrary harus dipakai di dalam LibraryProvider.')
  }
  return context
}
