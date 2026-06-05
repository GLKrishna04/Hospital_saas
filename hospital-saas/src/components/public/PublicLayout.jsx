import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './NavbarLanding';
import Footer from './FooterPlaceholder';

export default function PublicLayout({ children, title }) {
  return (
    <div className="public-site" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div className="top-strip">
        <div className="container">
          <div className="muted">Emergency support · 24/7 healthcare support · AI-powered healthcare platform · Trusted by 250+ hospitals</div>
          <div className="strip-actions">
            <Link to="/contact" className="btn btn-ghost">Contact Support</Link>
            <Link to="/apply" className="btn btn-primary">Hospital Apply</Link>
          </div>
        </div>
      </div>

      <Navbar />
      <main style={{ flex: 1, paddingTop: 120 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px' }}>
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
