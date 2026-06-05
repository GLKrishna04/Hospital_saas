import React from 'react';
import { Link } from 'react-router-dom';

export default function NavbarLanding() {
  return (
    <header style={{ width: '100%', padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 150, background: 'linear-gradient(180deg, rgba(2,6,23,0.6), rgba(2,6,23,0.4))', backdropFilter: 'blur(8px)' }}>
      <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', gap: 10, alignItems: 'center', textDecoration: 'none' }}>
          <div style={{ width: 44, height: 44, borderRadius: 10, background: 'linear-gradient(90deg,#0D6FFF,#06B6D4)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>MC</div>
          <div style={{ color: 'var(--text-primary)', fontWeight: 800 }}>MedCore</div>
        </Link>

        <nav style={{ display: 'flex', gap: 10, marginLeft: 12 }}>
          <Link to="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', padding: '8px 10px', borderRadius: 8 }}>Solutions</Link>
          <Link to="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', padding: '8px 10px', borderRadius: 8 }}>Features</Link>
          <Link to="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', padding: '8px 10px', borderRadius: 8 }}>AI Healthcare</Link>
          <Link to="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', padding: '8px 10px', borderRadius: 8 }}>Resources</Link>
        </nav>
      </div>

      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <Link to="/login" className="btn btn-ghost" style={{ textDecoration: 'none' }}>Login</Link>
        <button className="btn btn-primary">Book Demo</button>
      </div>
    </header>
  );
}
