'use client'

import { useState } from 'react'

interface DateRangeInputProps {
  startDate: string
  endDate: string
  onDateRangeChange: (start: Date, end: Date) => void
}

export default function DateRangeInput({
  startDate,
  endDate,
  onDateRangeChange,
}: DateRangeInputProps) {
  const [localStartDate, setLocalStartDate] = useState(startDate)
  const [localEndDate, setLocalEndDate] = useState(endDate)

  const handleBlur = () => {
    onDateRangeChange(new Date(localStartDate), new Date(localEndDate))
  }

  return (
    <>
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: 500 }}>
          Start Date
        </label>
        <input
          type="date"
          className="input"
          value={localStartDate}
          onChange={e => setLocalStartDate(e.target.value)}
          onBlur={handleBlur}
        />
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: 500 }}>
          End Date
        </label>
        <input
          type="date"
          className="input"
          value={localEndDate}
          onChange={e => setLocalEndDate(e.target.value)}
          onBlur={handleBlur}
        />
      </div>
    </>
  )
}
