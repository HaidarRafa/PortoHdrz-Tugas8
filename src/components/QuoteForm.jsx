import { useState } from 'react'
import { useLibrary } from '../context/LibraryContext.jsx'

const emptyForm = { teks: '', tokoh: '' }

function validate(form) {
  const errors = {}

  if (form.teks.trim().length < 10) {
    errors.teks = 'Kutipan Favorit Minimal 10 Karakter.'
  }
  if (form.tokoh.trim() && form.tokoh.trim().length < 2) {
    errors.tokoh = 'Tokoh Minimal 2 Karakter.'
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
      tokoh: form.tokoh.trim(),
    })
    setForm(emptyForm)
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label htmlFor="quote-text">Kutipan Favorit</label>
        <textarea
          id="quote-text"
          rows={3}
          value={form.teks}
          placeholder="Tulis Kalimat Khas Dari Buku..."
          onChange={(event) => update('teks', event.target.value)}
        />
        {errors.teks ? <span className="field-error">{errors.teks}</span> : null}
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

      <button type="submit" className="primary-button">
        Simpan Kutipan
      </button>
    </form>
  )
}
