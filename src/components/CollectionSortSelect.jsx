import SelectField from './SelectField.jsx'

const options = [
  { value: '', label: 'Urutan default' },
  { value: 'title', label: 'Judul A–Z' },
  { value: 'new', label: 'Tahun terbaru' },
  { value: 'old', label: 'Tahun terlama' },
  { value: 'rating', label: 'Rating personal' },
]

export default function CollectionSortSelect({ value, onChange }) {
  return (
    <SelectField
      id="collection-sort"
      label="Urutkan koleksi"
      value={value}
      options={options}
      onChange={onChange}
    />
  )
}
