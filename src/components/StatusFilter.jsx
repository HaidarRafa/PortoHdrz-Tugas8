import SelectField from './SelectField.jsx'

const options = [
  { value: '', label: 'Semua status' },
  { value: 'wishlist', label: 'Wishlist' },
  { value: 'dimiliki', label: 'Dimiliki' },
  { value: 'dibaca', label: 'Dibaca' },
]

export default function StatusFilter({ value, onChange }) {
  return (
    <SelectField
      id="status-filter"
      label="Filter status koleksi"
      value={value}
      options={options}
      onChange={onChange}
    />
  )
}
