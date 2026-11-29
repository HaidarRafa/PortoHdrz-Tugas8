import { STATUS, STATUS_LABELS } from '../data/seedLibrary.js'
import { useLibrary } from '../context/LibraryContext.jsx'

const statuses = [STATUS.WISHLIST, STATUS.DIMILIKI, STATUS.DIBACA]

export default function StatusPicker({ workId, status }) {
  const { setStatus } = useLibrary()

  return (
    <div className="status-picker" role="group" aria-label="Status buku">
      {statuses.map((value) => (
        <button
          key={value}
          type="button"
          className={value === status ? 'is-selected' : ''}
          aria-pressed={value === status}
          onClick={() => setStatus(workId, value)}
        >
          {STATUS_LABELS[value]}
        </button>
      ))}
    </div>
  )
}
