export default function QuoteCard({ quote, onDelete }) {
  return (
    <article className="quote-card">
      <p className="quote-text">“{quote.teks}”</p>
      <div className="quote-footer">
        <span className="quote-source">— {quote.tokoh || 'Tanpa Tokoh'}</span>
        {onDelete ? (
          <button
            type="button"
            className="danger-link"
            onClick={() => onDelete(quote.id)}
          >
            Hapus
          </button>
        ) : null}
      </div>
    </article>
  )
}
