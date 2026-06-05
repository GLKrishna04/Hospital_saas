import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Eye, EyeOff } from 'lucide-react';

const roles = [
  { value: 'super_admin', label: 'Super Admin' },
  { value: 'hospital_admin', label: 'Hospital Admin' },
  { value: 'doctor', label: 'Doctor' },
  { value: 'nurse', label: 'Nurse' },
  { value: 'patient', label: 'Patient' },
  { value: 'pharmacist', label: 'Pharmacist' },
  { value: 'lab_tech', label: 'Lab Tech' },
];

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', hospital: '', role: 'patient', password: '', confirmPassword: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.hospital.trim() || !form.password.trim() || !form.confirmPassword.trim()) {
      setError('Please fill in every field.');
      setSuccess('');
      return;
    }
    if (!validateEmail(form.email)) {
      setError('Enter a valid email address.');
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
    setSuccess('Account created successfully. Redirecting to login...');
    setTimeout(() => navigate('/login'), 1400);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div>
            <div className="auth-title">Create your MedCore account</div>
            <div className="auth-subtitle">Register with your hospital affiliation and role.</div>
          </div>
          <UserPlus size={28} />
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <label className="form-group">
            <span className="form-label">Full Name</span>
            <input
              type="text"
              className="form-input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Dr. Asha Patel"
              required
            />
          </label>

          <label className="form-group">
            <span className="form-label">Email Address</span>
            <input
              type="email"
              className="form-input"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="example@hospital.com"
              required
            />
          </label>

          <label className="form-group">
            <span className="form-label">Hospital / Clinic</span>
            <input
              type="text"
              className="form-input"
              value={form.hospital}
              onChange={(e) => setForm({ ...form, hospital: e.target.value })}
              placeholder="City General Hospital"
              required
            />
          </label>

          <label className="form-group">
            <span className="form-label">Role</span>
            <select
              className="form-select"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              {roles.map((role) => (
                <option key={role.value} value={role.value}>{role.label}</option>
              ))}
            </select>
          </label>

          <label className="form-group" style={{ position: 'relative' }}>
            <span className="form-label">Password</span>
            <input
              className="form-input"
              type={showPass ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Create password"
              required
            />
            <button type="button" className="password-toggle" onClick={() => setShowPass(!showPass)}>
              {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </label>

          <label className="form-group">
            <span className="form-label">Confirm Password</span>
            <input
              className="form-input"
              type={showPass ? 'text' : 'password'}
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              placeholder="Confirm password"
              required
            />
          </label>

          {error && <div className="auth-alert auth-alert-error">{error}</div>}
          {success && <div className="auth-alert auth-alert-success">{success}</div>}

          <button type="submit" className="btn btn-primary btn-lg">Create Account</button>

          <div className="auth-footer">
            Already have an account? <button type="button" className="link-button" onClick={() => navigate('/login')}>Sign In</button>
          </div>
        </form>
      </div>
    </div>
  );
}
