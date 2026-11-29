export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label className="visually-hidden" htmlFor="book-search">
        Cari Buku
      </label>
      <input
        id="book-search"
        className="search-input"
        type="search"
        value={value}
        placeholder="Cari Judul Atau Penulis"
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
