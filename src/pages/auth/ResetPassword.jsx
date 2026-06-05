import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock } from 'lucide-react';

export default function ResetPassword() {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const token = params.get('token');
  const [form, setForm] = useState({ password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.password.trim() || !form.confirmPassword.trim()) {
      setError('Please fill in both fields.');
      setSuccess('');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      setSuccess('');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      setSuccess('');
      return;
    }
    setError('');
    setSuccess('Password reset successfully. Redirecting to login...');
    setTimeout(() => navigate('/login'), 1200);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div>
            <div className="auth-title">Reset Password</div>
            <div className="auth-subtitle">
              {token ? 'Use the reset token to set a new secure password.' : 'Enter a new password to restore access.'}
            </div>
          </div>
          <Lock size={28} />
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <label className="form-group">
            <span className="form-label">New Password</span>
            <input
              className="form-input"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Enter new password"
              required
            />
          </label>
          <label className="form-group">
            <span className="form-label">Confirm Password</span>
            <input
              className="form-input"
              type="password"
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              placeholder="Confirm password"
              required
            />
          </label>
          {error && <div className="auth-alert auth-alert-error">{error}</div>}
          {success && <div className="auth-alert auth-alert-success">{success}</div>}
          <button type="submit" className="btn btn-primary btn-lg">Save Password</button>
          <div className="auth-footer">
            Remembered your password? <button type="button" className="link-button" onClick={() => navigate('/login')}>Sign In</button>
          </div>
        </form>
      </div>
    </div>
  );
}
