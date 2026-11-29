import SelectField from './SelectField.jsx'

const options = [
  { value: '', label: 'Relevansi' },
  { value: 'title', label: 'Judul A–Z' },
  { value: 'new', label: 'Terbaru' },
  { value: 'old', label: 'Terlama' },
  { value: 'rating', label: 'Rating tertinggi' },
]

export default function SortSelect({ value, onChange }) {
  return (
    <SelectField
      id="sort-select"
      label="Urutkan buku"
      value={value}
      options={options}
      onChange={onChange}
    />
  )
}
