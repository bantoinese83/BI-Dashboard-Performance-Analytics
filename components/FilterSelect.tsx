'use client'

interface FilterSelectProps {
  label: string
  value: string
  options: string[] | Array<{ value: string; label: string }>
  onChange: (value: string | null) => void
  placeholder?: string
  minWidth?: string
}

export default function FilterSelect({
  label,
  value,
  options,
  onChange,
  placeholder = 'All',
  minWidth = '150px',
}: FilterSelectProps) {
  const isStringArray = typeof options[0] === 'string'

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value || null)
  }

  return (
    <div>
      <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: 500 }}>
        {label}
      </label>
      <select className="select" value={value} onChange={handleChange} style={{ minWidth }}>
        <option value="">{placeholder}</option>
        {isStringArray
          ? (options as string[]).map(option => (
              <option key={option} value={option}>
                {option}
              </option>
            ))
          : (options as Array<{ value: string; label: string }>).map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
      </select>
    </div>
  )
}
