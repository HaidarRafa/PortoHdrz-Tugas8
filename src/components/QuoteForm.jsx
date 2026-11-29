import { useState } from 'react'
import { useLibrary } from '../context/LibraryContext.jsx'

const types = [
  { value: 'bijak', label: 'Bijak' },
  { value: 'romantis', label: 'Romantis' },
  { value: 'lainnya', label: 'Lainnya' },
]

const emptyForm = { teks: '', jenis: '', tokoh: '' }

function validate(form) {
  const errors = {}

  if (form.teks.trim().length < 10) errors.teks = 'Kutipan minimal 10 karakter.'
  if (!form.jenis) errors.jenis = 'Pilih jenis kutipan.'
  if (form.tokoh.trim() && form.tokoh.trim().length < 2) {
    errors.tokoh = 'Tokoh minimal 2 karakter.'
  }

  return errors
}

export default function QuoteForm({ workId }) {
  const { addKutipan } = useLibrary()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors({})
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    addKutipan(workId, {
      teks: form.teks.trim(),
      jenis: form.jenis,
      tokoh: form.tokoh.trim(),
    })
    setForm(emptyForm)
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label htmlFor="quote-text">Kutipan</label>
        <textarea
          id="quote-text"
          rows={3}
          value={form.teks}
          placeholder="Tulis kalimat khas dari buku..."
          onChange={(event) => update('teks', event.target.value)}
        />
        {errors.teks ? <span className="field-error">{errors.teks}</span> : null}
      </div>

      <div className="form-row-inline">
        <div className="form-row">
          <label htmlFor="quote-type">Jenis</label>
          <select
            id="quote-type"
            value={form.jenis}
            onChange={(event) => update('jenis', event.target.value)}
          >
            <option value="">Pilih jenis</option>
            {types.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          {errors.jenis ? <span className="field-error">{errors.jenis}</span> : null}
        </div>

        <div className="form-row">
          <label htmlFor="quote-character">Tokoh</label>
          <input
            id="quote-character"
            value={form.tokoh}
            placeholder="Opsional"
            onChange={(event) => update('tokoh', event.target.value)}
          />
          {errors.tokoh ? <span className="field-error">{errors.tokoh}</span> : null}
        </div>
      </div>

      <button type="submit" className="primary-button">
        Simpan kutipan
      </button>
    </form>
  )
}
