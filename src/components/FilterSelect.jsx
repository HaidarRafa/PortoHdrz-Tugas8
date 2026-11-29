import SelectField from './SelectField.jsx'

const options = [
  { value: '', label: 'Semua topik' },
  { value: 'fiction', label: 'Fiksi' },
  { value: 'fantasy', label: 'Fantasi' },
  { value: 'history', label: 'Sejarah' },
  { value: 'science', label: 'Sains' },
  { value: 'poetry', label: 'Puisi' },
]

export default function FilterSelect({ value, onChange }) {
  return (
    <SelectField
      id="subject-filter"
      label="Filter topik"
      value={value}
      options={options}
      onChange={onChange}
    />
  )
}
