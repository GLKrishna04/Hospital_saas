import React from 'react';

export default function NavbarPlaceholder() {
  return (
    <header style={{ width: '100%', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 150 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <div style={{ width: 44, height: 44, borderRadius: 8, background: 'linear-gradient(90deg,#0D6FFF,#06B6D4)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>MC</div>
        <div style={{ fontWeight: 800 }}>MedCore</div>
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <div style={{ color: 'var(--text-secondary)' }}>Navbar placeholder</div>
        <button className="btn btn-primary">Book Demo</button>
      </div>
    </header>
  );
}
