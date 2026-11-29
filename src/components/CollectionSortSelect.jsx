import SelectField from './SelectField.jsx'

const options = [
  { value: '', label: 'Urutan Default' },
  { value: 'title', label: 'Judul A–Z' },
  { value: 'new', label: 'Tahun Terbaru' },
  { value: 'old', label: 'Tahun Terlama' },
  { value: 'rating', label: 'Rating Personal' },
]

export default function CollectionSortSelect({ value, onChange }) {
  return (
    <SelectField
      id="collection-sort"
      label="Urutkan Koleksi"
      value={value}
      options={options}
      onChange={onChange}
    />
  )
}
