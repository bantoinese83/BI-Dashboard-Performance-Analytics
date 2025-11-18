'use client'

interface SyncButtonProps {
  onSync: () => void | Promise<void>
  loading?: boolean
}

export default function SyncButton({ onSync, loading = false }: SyncButtonProps) {
  return (
    <button className="btn btn-secondary" onClick={onSync} disabled={loading}>
      {loading ? 'Syncing...' : 'Sync Data'}
    </button>
  )
}
