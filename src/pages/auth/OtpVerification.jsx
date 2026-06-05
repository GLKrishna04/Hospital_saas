import { useEffect, useMemo, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const createDigits = () => Array.from({ length: 6 }, () => '');

export default function OtpVerification() {
  const [digits, setDigits] = useState(createDigits());
  const [error, setError] = useState('');
  const [timer, setTimer] = useState(30);
  const navigate = useNavigate();
  const inputsRef = useRef([]);

  const code = useMemo(() => digits.join(''), [digits]);

  useEffect(() => {
    if (timer <= 0) return;
    const interval = window.setInterval(() => setTimer((current) => current - 1), 1000);
    return () => window.clearInterval(interval);
  }, [timer]);

  const handleChange = (index, value) => {
    if (!/^[0-9]?$/.test(value)) return;
    const updated = [...digits];
    updated[index] = value;
    setDigits(updated);
    if (value && inputsRef.current[index + 1]) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !digits[index] && inputsRef.current[index - 1]) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (code.length !== 6) {
      setError('Please enter the 6-digit verification code.');
      return;
    }
    setError('');
    navigate('/reset-password?token=demo-reset-token');
  };

  const handleResend = () => {
    setTimer(30);
    setDigits(createDigits());
    setError('A new code has been sent to your email.');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div>
            <div className="auth-title">OTP Verification</div>
            <div className="auth-subtitle">Enter the 6-digit code sent to your registered email.</div>
          </div>
          <ShieldCheck size={28} />
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <span className="form-label">Verification Code</span>
            <div className="otp-grid">
              {digits.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputsRef.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="otp-box"
                />
              ))}
            </div>
          </div>
          {error && <div className="auth-alert auth-alert-error">{error}</div>}
          <button type="submit" className="btn btn-primary btn-lg">Verify Code</button>
          <div className="auth-footer" style={{ justifyContent: 'space-between', gap: 12 }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: 12 }}>
              {timer > 0 ? `Resend available in ${timer}s` : 'Code expired'}
            </span>
            <button type="button" className="link-button" disabled={timer > 0} onClick={handleResend}>
              Resend Code
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
