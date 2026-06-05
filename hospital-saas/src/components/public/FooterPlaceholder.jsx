import React from 'react';

export default function FooterPlaceholder() {
  return (
    <footer style={{ width: '100%', padding: '24px 20px', background: 'linear-gradient(180deg,#020617,#031524)', color: 'var(--text-muted)', marginTop: '24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>© {new Date().getFullYear()} MedCore</div>
        <div style={{ color: 'var(--text-secondary)' }}>Footer placeholder — premium footer will be added during redesign.</div>
      </div>
    </footer>
  );
}
