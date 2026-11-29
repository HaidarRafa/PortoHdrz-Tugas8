import { useLibrary } from '../context/LibraryContext.jsx'

export default function RatingInput({ workId, rating }) {
  const { setRating } = useLibrary()

  return (
    <div className="rating-input" role="group" aria-label="Rating Personal">
      {[1, 2, 3, 4, 5].map((value) => (
        <button
          key={value}
          type="button"
          className={value <= (rating || 0) ? 'is-filled' : ''}
          aria-label={`${value} Bintang`}
          aria-pressed={rating === value}
          onClick={() => setRating(workId, rating === value ? null : value)}
        >
          ★
        </button>
      ))}
      <span className="rating-note">{rating ? `${rating}/5` : 'Belum Dinilai'}</span>
    </div>
  )
}
