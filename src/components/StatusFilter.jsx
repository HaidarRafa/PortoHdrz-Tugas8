import SelectField from './SelectField.jsx'

const options = [
  { value: '', label: 'Semua Status' },
  { value: 'wishlist', label: 'Wishlist' },
  { value: 'dimiliki', label: 'Dimiliki' },
  { value: 'dibaca', label: 'Dibaca' },
]

export default function StatusFilter({ value, onChange }) {
  return (
    <SelectField
      id="status-filter"
      label="Filter Status Koleksi"
      value={value}
      options={options}
      onChange={onChange}
    />
  )
}
