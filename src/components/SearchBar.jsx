export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label className="visually-hidden" htmlFor="book-search">
        Cari buku
      </label>
      <input
        id="book-search"
        className="search-input"
        type="search"
        value={value}
        placeholder="Cari judul atau penulis"
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
