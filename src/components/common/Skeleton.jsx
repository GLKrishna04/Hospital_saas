export function SkeletonCard({ lineCount = 4 }) {
  return (
    <div className="card">
      {[...Array(lineCount)].map((_, index) => (
        <div key={index} className="skeleton" style={{ height: 18, marginBottom: index < lineCount - 1 ? 14 : 0, borderRadius: 10 }} />
      ))}
    </div>
  );
}

export function SkeletonTable({ rows = 4, cols = 5 }) {
  return (
    <div className="card">
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap: 16, marginBottom: 18 }}>
        {[...Array(cols)].map((_, index) => (
          <div key={index} className="skeleton" style={{ height: 18, borderRadius: 10 }} />
        ))}
      </div>
      {[...Array(rows)].map((row) => (
        <div key={row} style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap: 16, marginBottom: 12 }}>
          {[...Array(cols)].map((_, cell) => (
            <div key={cell} className="skeleton" style={{ height: 16, borderRadius: 10 }} />
          ))}
        </div>
      ))}
    </div>
  );
}

export function SkeletonStat() {
  return (
    <div className="stat-card">
      <div className="skeleton" style={{ width: 48, height: 48, borderRadius: 16, marginBottom: 16 }} />
      <div className="skeleton" style={{ height: 24, width: '70%', borderRadius: 10, marginBottom: 10 }} />
      <div className="skeleton" style={{ height: 16, width: '40%', borderRadius: 10 }} />
    </div>
  );
}
