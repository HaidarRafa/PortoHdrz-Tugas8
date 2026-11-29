import { useState } from 'react'
import { useLibrary } from '../context/LibraryContext.jsx'

export default function TraitChips({ workId, traits }) {
  const { setCiriKhas } = useLibrary()
  const [value, setValue] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const clean = value.trim().replace(/\s+/g, ' ')
    if (!clean) return

    if (!traits.some((trait) => trait.toLowerCase() === clean.toLowerCase())) {
      setCiriKhas(workId, [...traits, clean.slice(0, 24)])
    }
    setValue('')
  }

  return (
    <div className="trait-block">
      <div className="trait-list">
        {traits.length ? (
          traits.map((trait) => (
            <span key={trait} className="trait-chip">
              {trait}
              <button
                type="button"
                aria-label={`Hapus ${trait}`}
                onClick={() => setCiriKhas(workId, traits.filter((item) => item !== trait))}
              >
                ×
              </button>
            </span>
          ))
        ) : (
          <span className="muted-text">Belum ada ciri khas.</span>
        )}
      </div>

      <form className="trait-form" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="trait-input">
          Tambah ciri khas
        </label>
        <input
          id="trait-input"
          value={value}
          maxLength={24}
          placeholder="Tambah ciri khas"
          onChange={(event) => setValue(event.target.value)}
        />
        <button type="submit">Tambah</button>
      </form>
    </div>
  )
}
