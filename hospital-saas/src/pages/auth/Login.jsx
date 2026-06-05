import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import { Eye, EyeOff, LogIn, Shield, Stethoscope, Users, Pill, Briefcase, Phone, HeartHandshake } from 'lucide-react';

const quickLogins = [
  { role: ROLES.SUPER_ADMIN, label: 'Super Admin', email: 'superadmin@medcore.com', icon: Shield, color: '#6B21A8', bg: '#EDE9FE' },
  { role: ROLES.HOSPITAL_ADMIN, label: 'Hospital Admin', email: 'admin@cityhospital.com', icon: Users, color: '#0066FF', bg: '#EBF3FF' },
  { role: ROLES.DOCTOR, label: 'Doctor', email: 'doctor@cityhospital.com', icon: Stethoscope, color: '#10B981', bg: '#D1FAE5' },
  { role: ROLES.NURSE, label: 'Nurse', email: 'nurse@cityhospital.com', icon: Users, color: '#F59E0B', bg: '#FEF3C7' },
  { role: ROLES.PATIENT, label: 'Patient', email: 'patient@medcore.com', icon: Users, color: '#EF4444', bg: '#FEE2E2' },
  { role: ROLES.PHARMACIST, label: 'Pharmacist', email: 'pharma@cityhospital.com', icon: Pill, color: '#06B6D4', bg: '#CFFAFE' },
  { role: ROLES.LAB_TECH, label: 'Lab Tech', email: 'lab@cityhospital.com', icon: Briefcase, color: '#8B5CF6', bg: '#EDE9FE' },
  { role: ROLES.RECEPTIONIST, label: 'Receptionist', email: 'receptionist@cityhospital.com', icon: Phone, color: '#EC4899', bg: '#FCE7F3' },
  { role: ROLES.HR, label: 'HR Manager', email: 'hr@cityhospital.com', icon: HeartHandshake, color: '#14B8A6', bg: '#CCFBF1' },
];

const roleHomeMap = {
  [ROLES.SUPER_ADMIN]: '/super-admin',
  [ROLES.HOSPITAL_ADMIN]: '/admin',
  [ROLES.DOCTOR]: '/doctor',
  [ROLES.NURSE]: '/nurse',
  [ROLES.PATIENT]: '/patient',
  [ROLES.PHARMACIST]: '/pharmacy',
  [ROLES.LAB_TECH]: '/lab',
  [ROLES.RECEPTIONIST]: '/receptionist',
  [ROLES.HR]: '/hr',
};

export default function Login() {
  const { login, loading, error, setError, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('superadmin@medcore.com');
  const [password, setPassword] = useState('admin123');
  const [showPass, setShowPass] = useState(false);

  useEffect(() => {
    if (user) navigate(roleHomeMap[user.role] || '/');
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password);
  };

  const quickLogin = (q) => {
    setEmail(q.email);
    setPassword('admin123');
    setError('');
    setTimeout(() => login(q.email, 'admin123'), 100);
  };

  return (
    <div style={{
      minHeight: '100vh', background: 'linear-gradient(135deg, #0A1628 0%, #0D2244 50%, #0A1628 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background decoration */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'rgba(0,102,255,0.06)', top: -200, right: -200 }} />
        <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'rgba(6,182,212,0.04)', bottom: -100, left: -100 }} />
        {[...Array(20)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            width: Math.random() * 3 + 1, height: Math.random() * 3 + 1,
            borderRadius: '50%', background: 'rgba(255,255,255,0.15)',
            top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`,
          }} />
        ))}
      </div>

      <div style={{ display: 'flex', gap: 32, width: '100%', maxWidth: 960, alignItems: 'flex-start', zIndex: 1 }}>
        {/* Left panel */}
        <div style={{ flex: 1, color: '#fff', display: 'none' }} className="left-panel">
          <div style={{ marginBottom: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: 'linear-gradient(135deg, #0066FF, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700 }}>M</div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 700 }}>MedCore</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>Enterprise Hospital SaaS</div>
              </div>
            </div>
            <h1 style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.2, marginBottom: 16 }}>
              Healthcare Management<br />
              <span style={{ color: '#06B6D4' }}>Reimagined</span>
            </h1>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
              A complete multi-hospital SaaS platform with 240+ features covering every aspect of hospital operations.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[['5+', 'Hospitals'], ['240+', 'Features'], ['1,200+', 'Patients'], ['$284K', 'Revenue']].map(([v, l]) => (
              <div key={l} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: '14px 18px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#06B6D4' }}>{v}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Login card */}
        <div style={{ width: '100%', maxWidth: 440 }}>
          <div style={{ background: '#fff', borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 64px rgba(0,0,0,0.3)' }}>
            {/* Header */}
            <div style={{ padding: '28px 32px 24px', background: 'linear-gradient(135deg, #0A1628, #0D2244)', textAlign: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 8 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg, #0066FF, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 700, color: '#fff' }}>M</div>
                <span style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>MedCore</span>
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>Sign in to your account</div>
            </div>

            <div style={{ padding: '24px 32px 32px' }}>
              {/* Quick Access */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>Quick Access — Demo Roles</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, maxHeight: '140px', overflowY: 'auto', paddingRight: 6 }}>
                  {quickLogins.map(q => {
                    const Icon = q.icon;
                    return (
                      <button key={q.role} onClick={() => quickLogin(q)} style={{
                        padding: '8px 6px', borderRadius: 10, border: `1px solid ${q.bg}`,
                        background: q.bg, cursor: 'pointer', display: 'flex',
                        flexDirection: 'column', alignItems: 'center', gap: 4,
                        transition: 'all 0.15s',
                      }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                      >
                        <Icon size={14} color={q.color} />
                        <span style={{ fontSize: 10, fontWeight: 600, color: q.color, whiteSpace: 'nowrap' }}>{q.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <div style={{ height: 1, flex: 1, background: 'var(--border)' }} />
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>or sign in manually</span>
                <div style={{ height: 1, flex: 1, background: 'var(--border)' }} />
              </div>

              <form onSubmit={handleSubmit}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Password</label>
                    <div style={{ position: 'relative' }}>
                      <input className="form-input" type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" required style={{ paddingRight: 40, width: '100%' }} />
                      <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                  {error && (
                    <div style={{ padding: '8px 12px', background: '#FEE2E2', borderRadius: 'var(--radius)', fontSize: 12, color: '#991B1B', border: '1px solid #FECACA' }}>{error}</div>
                  )}
                  <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}>
                    {loading ? (
                      <div style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                    ) : (
                      <><LogIn size={16} />Sign In</>
                    )}
                  </button>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontSize: 12 }}>
                    <button type="button" className="link-button" onClick={() => navigate('/forgot-password')} style={{ padding: 0 }}>Forgot password?</button>
                    <button type="button" className="link-button" onClick={() => navigate('/signup')} style={{ padding: 0 }}>Create account</button>
                  </div>
                </div>
              </form>

              <div style={{ marginTop: 20, padding: '12px', background: '#F8FAFC', borderRadius: 10, border: '1px solid var(--border)' }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500, marginBottom: 4 }}>Demo credentials (all roles)</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)' }}>Password: <strong>admin123</strong></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
