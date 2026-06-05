import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--border)', padding: '28px 20px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
        <div>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>MedCore</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Enterprise hospital SaaS platform — secure, compliant, scalable.</div>
          <div style={{ marginTop: 12, fontSize: 13 }}>Emergency: <strong>+1 (800) 555-0199</strong></div>
        </div>
        <div>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Quick Links</div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--text-secondary)' }}>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/doctors">Doctors</Link></li>
            <li><Link to="/blogs">Blogs</Link></li>
          </ul>
        </div>
        <div>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Contact</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>support@medcore.com</div>
          <div style={{ marginTop: 8, fontSize: 13, color: 'var(--text-secondary)' }}>123 Health Ave, Suite 400, New York, NY</div>
        </div>
      </div>
      <div style={{ maxWidth: 1200, margin: '18px auto 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', fontSize: 13, color: 'var(--text-muted)' }}>
        <div>© {new Date().getFullYear()} MedCore. All rights reserved.</div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
