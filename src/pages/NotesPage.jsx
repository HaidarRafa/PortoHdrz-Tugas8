import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro.jsx'
import StateMessage from '../components/StateMessage.jsx'
import NoteCard from '../components/NoteCard.jsx'
import QuoteCard from '../components/QuoteCard.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'

const tabs = [
  { id: 'catatan', label: 'Catatan' },
  { id: 'kutipan', label: 'Kutipan' },
]

export default function NotesPage() {
  const { entries } = useLibrary()
  const [tab, setTab] = useState('catatan')
  const [query, setQuery] = useState('')

  const notes = useMemo(
    () =>
      Object.entries(entries)
        .filter(([, entry]) => {
          const catatan = typeof entry.catatan === 'string' ? entry.catatan.trim() : ''
          const tokoh = typeof entry.tokohFavorit === 'string' ? entry.tokohFavorit.trim() : ''
          return Boolean(catatan || tokoh || entry.selesaiDibaca || entry.rating)
        })
        .sort(([, a], [, b]) =>
          (b.selesaiDibaca || '').localeCompare(a.selesaiDibaca || ''),
        ),
    [entries],
  )

  const quotes = useMemo(
    () =>
      Object.entries(entries)
        .flatMap(([workId, entry]) =>
          (entry.kutipan || []).map((quote) => ({
            workId,
            quote,
            title: entry.meta?.title || workId,
          })),
        )
        .sort(
          (a, b) =>
            Number(b.quote.createdAt || 0) - Number(a.quote.createdAt || 0),
        ),
    [entries],
  )

  const needle = query.trim().toLowerCase()
  const filteredNotes = needle
    ? notes.filter(([workId, entry]) =>
        `${entry.meta?.title || workId} ${entry.catatan || ''} ${entry.tokohFavorit || ''}`
          .toLowerCase()
          .includes(needle),
      )
    : notes

  const filteredQuotes = needle
    ? quotes.filter(({ title, quote }) =>
        `${title} ${quote.teks} ${quote.tokoh || ''}`.toLowerCase().includes(needle),
      )
    : quotes

  const isNotes = tab === 'catatan'
  const items = isNotes ? filteredNotes : filteredQuotes
  const total = isNotes ? notes.length : quotes.length
  const emptyMessage = needle
    ? `Tidak ada ${isNotes ? 'catatan' : 'kutipan'} yang cocok.`
    : `Belum ada ${isNotes ? 'catatan' : 'kutipan'}.`

  return (
    <section className="page">
      <PageIntro title="Catatan" description="Catatan dan kutipan dari semua buku." />

      <div className="notes-toolbar">
        <div className="notes-tabs" role="tablist" aria-label="Jenis catatan">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              className={tab === item.id ? 'is-selected' : ''}
              onClick={() => setTab(item.id)}
            >
              {item.label}
              <span>{item.id === 'catatan' ? notes.length : quotes.length}</span>
            </button>
          ))}
        </div>

        <div className="notes-search">
          <label className="visually-hidden" htmlFor="notes-search">
            Cari catatan
          </label>
          <input
            id="notes-search"
            type="search"
            value={query}
            placeholder={`Cari ${isNotes ? 'catatan' : 'kutipan'}`}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      {items.length ? (
        <>
          <p className="result-count">
            {items.length} dari {total} {isNotes ? 'catatan' : 'kutipan'}
          </p>

          <div className="notes-list">
            {isNotes
              ? filteredNotes.map(([workId, entry]) => (
                  <NoteCard key={workId} workId={workId} entry={entry} />
                ))
              : filteredQuotes.map(({ workId, quote, title }) => (
                  <div className="quote-group" key={quote.id}>
                    <Link className="note-book-link" to={`/buku/${workId}`}>
                      {title}
                    </Link>
                    <QuoteCard workId={workId} quote={quote} />
                  </div>
                ))}
          </div>
        </>
      ) : (
        <>
          <StateMessage variant="empty" message={emptyMessage} />
          <Link className="text-link" to="/buku">
            Tambah buku ke koleksi
          </Link>
        </>
      )}
    </section>
  )
}
