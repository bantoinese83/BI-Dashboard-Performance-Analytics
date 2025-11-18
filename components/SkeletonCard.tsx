'use client'

export default function SkeletonCard() {
  return (
    <div
      className="card"
      style={{
        padding: '16px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: '60px',
          height: '12px',
          backgroundColor: '#e5e7eb',
          borderRadius: '4px',
          margin: '0 auto 8px auto',
          animation: 'pulse 1.5s ease-in-out infinite',
        }}
      />
      <div
        style={{
          width: '100px',
          height: '24px',
          backgroundColor: '#d1d5db',
          borderRadius: '4px',
          margin: '0 auto',
          animation: 'pulse 1.5s ease-in-out infinite',
          animationDelay: '0.2s',
        }}
      />
      <style jsx global>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  )
}

