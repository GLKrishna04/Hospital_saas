import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail } from 'lucide-react';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Email address is required.');
      setMessage('');
      return;
    }
    if (!emailPattern.test(email)) {
      setError('Enter a valid email address.');
      setMessage('');
      return;
    }
    setError('');
    setMessage('If this email is registered, a recovery code has been sent.');
    setTimeout(() => navigate('/otp-verification'), 1100);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div>
            <div className="auth-title">Forgot Password</div>
            <div className="auth-subtitle">Enter your email to receive a recovery code.</div>
          </div>
          <Mail size={28} />
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <label className="form-group">
            <span className="form-label">Email Address</span>
            <input
              className="form-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@hospital.com"
              required
            />
          </label>
          {error && <div className="auth-alert auth-alert-error">{error}</div>}
          {message && <div className="auth-alert auth-alert-success">{message}</div>}
          <button type="submit" className="btn btn-primary btn-lg">Send Recovery Code</button>
          <div className="auth-footer">
            Remembered your password? <button type="button" className="link-button" onClick={() => navigate('/login')}>Sign In</button>
          </div>
        </form>
      </div>
    </div>
  );
}
