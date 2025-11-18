'use client'

interface EmptyStateProps {
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  icon?: React.ReactNode
}

export default function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon,
}: EmptyStateProps) {
  return (
    <div
      style={{
        textAlign: 'center',
        padding: '60px 20px',
        color: '#6b7280',
      }}
    >
      {icon || (
        <div
          style={{
            width: '80px',
            height: '80px',
            margin: '0 auto 24px auto',
            borderRadius: '50%',
            background: '#f3f4f6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '40px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
          }}
        >
          📊
        </div>
      )}
      <h3
        style={{
          fontSize: '22px',
          fontWeight: 700,
          color: '#1a1a1a',
          marginBottom: '12px',
        }}
      >
        {title}
      </h3>
      {description && (
        <p
          style={{
            fontSize: '15px',
            color: '#6b7280',
            maxWidth: '400px',
            margin: '0 auto',
            marginBottom: actionLabel ? '28px' : '0',
            lineHeight: '1.6',
          }}
        >
          {description}
        </p>
      )}
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="btn btn-primary"
          style={{
            marginTop: '20px',
          }}
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
