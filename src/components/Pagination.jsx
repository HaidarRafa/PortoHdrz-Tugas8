export default function Pagination({ page, total, limit, onPageChange }) {
  const totalPages = Math.ceil(total / limit)

  if (totalPages <= 1) return null

  return (
    <nav className="pagination" aria-label="Halaman Hasil">
      <button type="button" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        Sebelumnya
      </button>
      <span aria-current="page">
        Halaman {page} / {totalPages}
      </span>
      <button type="button" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
        Berikutnya
      </button>
    </nav>
  )
}
