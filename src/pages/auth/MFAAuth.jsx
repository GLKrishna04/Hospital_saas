import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';

export default function MFAAuth() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const authenticatorCode = '827451';
  const otpauthUrl = 'otpauth://totp/MedCore:superadmin@medcore.com?secret=JBSWY3DPEHPK3PXP&issuer=MedCore';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (code.trim().length !== 6) {
      setError('Please enter a valid 6-digit code.');
      setSuccess('');
      return;
    }
    if (code !== authenticatorCode) {
      setError('The code does not match. Check your authenticator app.');
      setSuccess('');
      return;
    }
    setError('');
    setSuccess('MFA setup complete. Redirecting to dashboard...');
    setTimeout(() => navigate('/'), 1200);
  };

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: 520 }}>
        <div className="auth-header">
          <div>
            <div className="auth-title">MFA Setup</div>
            <div className="auth-subtitle">Secure your MedCore account by configuring two-factor authentication.</div>
          </div>
          <Shield size={28} />
        </div>
        <div className="auth-form">
          <div className="form-group">
            <span className="form-label">Scan the QR code with your authenticator app</span>
            <div className="mfa-qr">QR code placeholder</div>
          </div>
          <div className="form-group">
            <span className="form-label">Manual setup key</span>
            <div style={{ padding: '12px 14px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--bg)' }}>
              JBSWY3DPEHPK3PXP
            </div>
          </div>
          <form onSubmit={handleSubmit} className="auth-form">
            <label className="form-group">
              <span className="form-label">Authenticator Code</span>
              <input
                className="form-input"
                type="text"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                placeholder="123456"
                required
              />
            </label>
            {error && <div className="auth-alert auth-alert-error">{error}</div>}
            {success && <div className="auth-alert auth-alert-success">{success}</div>}
            <button type="submit" className="btn btn-primary btn-lg">Complete Setup</button>
          </form>
          <div style={{ marginTop: 16, fontSize: 12, color: 'var(--text-secondary)' }}>
            Use Google Authenticator, Authy, or Microsoft Authenticator. Your current test code is <strong>{authenticatorCode}</strong> for demo purposes.
          </div>
        </div>
      </div>
    </div>
  );
}
