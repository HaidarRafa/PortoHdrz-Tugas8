import { useLibrary } from '../context/LibraryContext.jsx'

const typeLabels = {
  bijak: 'Bijak',
  romantis: 'Romantis',
  lainnya: 'Lainnya',
}

export default function QuoteCard({ workId, quote }) {
  const { removeKutipan } = useLibrary()

  return (
    <article className="quote-card">
      <span className="quote-type">{typeLabels[quote.jenis] || quote.jenis}</span>
      <blockquote>“{quote.teks}”</blockquote>
      <div className="quote-footer">
        <span>{quote.tokoh ? `— ${quote.tokoh}` : '— tanpa tokoh'}</span>
        <button type="button" onClick={() => removeKutipan(workId, quote.id)}>
          Hapus
        </button>
      </div>
    </article>
  )
}
