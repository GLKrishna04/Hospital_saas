import React from 'react';
import { Link } from 'react-router-dom';

export default function FooterPremium() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer-premium">
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '18px 20px', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 56, height: 56, borderRadius: 12, background: 'linear-gradient(90deg,#0D6FFF,#06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800 }}>MC</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 18, color: 'var(--text-primary)' }}>MedCore</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>AI-powered multi-hospital operating system — secure, compliant, enterprise-ready.</div>
            </div>
          </div>
          <div style={{ marginTop: 12, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="badge-glass">HIPAA Compliant</div>
            <div className="badge-glass">ISO 27001</div>
            <div className="badge-glass">SOC 2</div>
            <div className="badge-glass">99.99% Uptime</div>
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Product</div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--text-secondary)' }}>
            <li><Link to="/solutions">Solutions</Link></li>
            <li><Link to="/features">Features</Link></li>
            <li><Link to="/pricing">Pricing</Link></li>
            <li><Link to="/dashboards">Dashboards</Link></li>
          </ul>
        </div>

        <div>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Company</div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--text-secondary)' }}>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/partners">Partners</Link></li>
            <li><Link to="/press">Press</Link></li>
          </ul>
        </div>

        <div>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Support</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Emergency: <strong>+1 (800) 555-0199</strong></div>
          <div style={{ marginTop: 8 }}><Link to="/contact">Contact Support</Link></div>
          <div style={{ marginTop: 12 }}>
            <form onSubmit={(e) => e.preventDefault()}>
              <div style={{ display: 'flex', gap: 8 }}>
                <input className="form-input" placeholder="Subscribe to updates" />
                <button className="btn btn-primary">Subscribe</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '18px auto 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px', fontSize: 13, color: 'var(--text-muted)' }}>
        <div>© {year} MedCore. All rights reserved.</div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
