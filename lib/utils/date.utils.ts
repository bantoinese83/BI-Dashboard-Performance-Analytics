import { format, parseISO } from 'date-fns'

export function formatDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, 'yyyy-MM-dd')
}

export function formatDateDisplay(date: Date | string): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, 'MMM dd')
}

export function getDefaultDateRange(daysBack: number = 30) {
  return {
    start: new Date(Date.now() - daysBack * 24 * 60 * 60 * 1000),
    end: new Date(),
  }
}
