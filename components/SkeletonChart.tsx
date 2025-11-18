'use client'

export default function SkeletonChart() {
  return (
    <div className="card" style={{ padding: '20px' }}>
      <div
        style={{
          width: '200px',
          height: '20px',
          backgroundColor: '#e5e7eb',
          borderRadius: '4px',
          marginBottom: '20px',
          animation: 'pulse 1.5s ease-in-out infinite',
        }}
      />
      <div style={{ height: '300px', position: 'relative' }}>
        {/* Simulate chart grid */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              style={{
                width: '100%',
                height: '1px',
                backgroundColor: '#f3f4f6',
              }}
            />
          ))}
        </div>
        {/* Simulate chart bars/lines */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-around',
            padding: '0 20px',
            height: '80%',
          }}
        >
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              style={{
                width: '30px',
                height: `${Math.random() * 60 + 20}%`,
                backgroundColor: '#d1d5db',
                borderRadius: '4px 4px 0 0',
                animation: 'pulse 1.5s ease-in-out infinite',
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      </div>
      <style jsx global>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.4;
          }
        }
      `}</style>
    </div>
  )
}

