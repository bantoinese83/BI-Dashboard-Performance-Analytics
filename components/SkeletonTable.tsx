'use client'

export default function SkeletonTable() {
  return (
    <div className="card" style={{ overflowX: 'auto' }}>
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
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            {[...Array(9)].map((_, i) => (
              <th
                key={i}
                style={{
                  padding: '12px 15px',
                  borderBottom: '1px solid #e5e7eb',
                  fontSize: '12px',
                  color: '#6b7280',
                  textTransform: 'uppercase',
                }}
              >
                <div
                  style={{
                    width: '60px',
                    height: '12px',
                    backgroundColor: '#e5e7eb',
                    borderRadius: '4px',
                    animation: 'pulse 1.5s ease-in-out infinite',
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[...Array(5)].map((_, rowIndex) => (
            <tr key={rowIndex}>
              {[...Array(9)].map((_, colIndex) => (
                <td
                  key={colIndex}
                  style={{
                    padding: '12px 15px',
                    borderBottom: '1px solid #f3f4f6',
                  }}
                >
                  <div
                    style={{
                      width: colIndex < 3 ? '80px' : '60px',
                      height: '16px',
                      backgroundColor: '#e5e7eb',
                      borderRadius: '4px',
                      animation: 'pulse 1.5s ease-in-out infinite',
                      animationDelay: `${(rowIndex * 9 + colIndex) * 0.05}s`,
                    }}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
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

