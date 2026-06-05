import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import {
  LayoutDashboard, Building2, Users, UserCheck, Calendar, FileText,
  Pill, FlaskConical, Radio, Bed, CreditCard, Package, UserCog,
  BarChart3, Bell, Shield, Settings, ChevronRight, Activity,
  Stethoscope, ClipboardList, Heart, Zap, TrendingUp, Layers,
  LogOut
} from 'lucide-react';

const navConfig = {
  [ROLES.SUPER_ADMIN]: [
    { section: 'Overview', items: [
      { label: 'Dashboard', path: '/super-admin', icon: LayoutDashboard },
      { label: 'SaaS Analytics', path: '/super-admin/analytics', icon: TrendingUp },
    ]},
    { section: 'Hospitals', items: [
      { label: 'Hospital Management', path: '/super-admin/hospitals', icon: Building2 },
      { label: 'Approvals', path: '/super-admin/approvals', icon: UserCheck, badge: 3 },
      { label: 'Subscriptions', path: '/super-admin/subscriptions', icon: CreditCard },
    ]},
    { section: 'Platform', items: [
      { label: 'Revenue', path: '/super-admin/revenue', icon: BarChart3 },
      { label: 'Notifications', path: '/super-admin/notifications', icon: Bell },
      { label: 'White-label', path: '/super-admin/whitelabel', icon: Layers },
      { label: 'Settings', path: '/super-admin/settings', icon: Settings },
    ]},
  ],
  [ROLES.HOSPITAL_ADMIN]: [
    { section: 'Overview', items: [
      { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
      { label: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
    ]},
    { section: 'People', items: [
      { label: 'Patients', path: '/admin/patients', icon: Users },
      { label: 'Doctors', path: '/admin/doctors', icon: Stethoscope },
      { label: 'Staff & HR', path: '/admin/staff', icon: UserCog },
      { label: 'Departments', path: '/admin/departments', icon: Building2 },
    ]},
    { section: 'Clinical', items: [
      { label: 'Appointments', path: '/admin/appointments', icon: Calendar },
      { label: 'ICU Monitor', path: '/admin/icu', icon: Heart },
      { label: 'Emergency', path: '/admin/emergency', icon: Zap },
    ]},
    { section: 'Operations', items: [
      { label: 'Billing', path: '/admin/billing', icon: CreditCard },
      { label: 'Pharmacy', path: '/admin/pharmacy', icon: Pill },
      { label: 'Laboratory', path: '/admin/lab', icon: FlaskConical },
      { label: 'Radiology', path: '/admin/radiology', icon: Radio },
      { label: 'Inventory', path: '/admin/inventory', icon: Package },
    ]},
    { section: 'System', items: [
      { label: 'Notifications', path: '/admin/notifications', icon: Bell },
      { label: 'Reports', path: '/admin/reports', icon: FileText },
      { label: 'Settings', path: '/admin/settings', icon: Settings },
    ]},
  ],
  [ROLES.DOCTOR]: [
    { section: 'My Practice', items: [
      { label: 'Dashboard', path: '/doctor', icon: LayoutDashboard },
      { label: 'My Schedule', path: '/doctor/schedule', icon: Calendar },
      { label: 'My Patients', path: '/doctor/patients', icon: Users },
    ]},
    { section: 'Clinical', items: [
      { label: 'Appointments', path: '/doctor/appointments', icon: ClipboardList },
      { label: 'Prescriptions', path: '/doctor/prescriptions', icon: Pill },
      { label: 'Consultations', path: '/doctor/consultations', icon: Stethoscope },
    ]},
    { section: 'Tools', items: [
      { label: 'Lab Results', path: '/doctor/lab', icon: FlaskConical },
      { label: 'Analytics', path: '/doctor/analytics', icon: Activity },
      { label: 'Notifications', path: '/doctor/notifications', icon: Bell },
    ]},
  ],
  [ROLES.NURSE]: [
    { section: 'Overview', items: [
      { label: 'Dashboard', path: '/nurse', icon: LayoutDashboard },
    ]},
    { section: 'Care', items: [
      { label: 'My Patients', path: '/nurse/patients', icon: Users },
      { label: 'ICU Monitor', path: '/nurse/icu', icon: Heart },
      { label: 'Vitals', path: '/nurse/vitals', icon: Activity },
    ]},
    { section: 'Tools', items: [
      { label: 'Medications', path: '/nurse/medications', icon: Pill },
      { label: 'Notifications', path: '/nurse/notifications', icon: Bell },
    ]},
  ],
  [ROLES.PATIENT]: [
    { section: 'My Health', items: [
      { label: 'Dashboard', path: '/patient', icon: LayoutDashboard },
      { label: 'My Appointments', path: '/patient/appointments', icon: Calendar },
      { label: 'Book Appointment', path: '/patient/book', icon: UserCheck },
    ]},
    { section: 'Records', items: [
      { label: 'Medical History', path: '/patient/history', icon: FileText },
      { label: 'Prescriptions', path: '/patient/prescriptions', icon: Pill },
      { label: 'Lab Reports', path: '/patient/reports', icon: FlaskConical },
    ]},
    { section: 'Account', items: [
      { label: 'Billing', path: '/patient/billing', icon: CreditCard },
      { label: 'Notifications', path: '/patient/notifications', icon: Bell },
    ]},
  ],
  [ROLES.PHARMACIST]: [
    { section: 'Pharmacy', items: [
      { label: 'Dashboard', path: '/pharmacy', icon: LayoutDashboard },
      { label: 'Inventory', path: '/pharmacy/inventory', icon: Package },
      { label: 'Dispense', path: '/pharmacy/dispense', icon: Pill },
      { label: 'Orders', path: '/pharmacy/orders', icon: ClipboardList },
    ]},
    { section: 'Reports', items: [
      { label: 'Sales Report', path: '/pharmacy/sales', icon: BarChart3 },
      { label: 'Expiry Alerts', path: '/pharmacy/alerts', icon: Bell },
    ]},
  ],
  [ROLES.LAB_TECH]: [
    { section: 'Laboratory', items: [
      { label: 'Dashboard', path: '/lab', icon: LayoutDashboard },
      { label: 'Test Queue', path: '/lab/queue', icon: ClipboardList },
      { label: 'Upload Reports', path: '/lab/reports', icon: FileText },
    ]},
    { section: 'Tools', items: [
      { label: 'Test Categories', path: '/lab/categories', icon: FlaskConical },
      { label: 'Analytics', path: '/lab/analytics', icon: BarChart3 },
    ]},
  ],
  [ROLES.RECEPTIONIST]: [
    { section: 'Reception', items: [
      { label: 'Dashboard', path: '/receptionist', icon: LayoutDashboard },
      { label: 'Appointments', path: '/receptionist/appointments', icon: Calendar },
      { label: 'Patient Desk', path: '/receptionist/patients', icon: Users },
      { label: 'Check-in', path: '/receptionist/checkin', icon: ClipboardList },
      { label: 'Notifications', path: '/receptionist/notifications', icon: Bell },
    ]},
  ],
  [ROLES.HR]: [
    { section: 'HR Management', items: [
      { label: 'Dashboard', path: '/hr', icon: LayoutDashboard },
      { label: 'Employees', path: '/hr/employees', icon: Users },
      { label: 'Payroll', path: '/hr/payroll', icon: BarChart3 },
      { label: 'Attendance', path: '/hr/attendance', icon: Calendar },
      { label: 'Notifications', path: '/hr/notifications', icon: Bell },
    ]},
  ],
};

const roleLabels = {
  [ROLES.SUPER_ADMIN]: { label: 'Super Admin', color: '#6B21A8', bg: '#EDE9FE' },
  [ROLES.HOSPITAL_ADMIN]: { label: 'Hospital Admin', color: '#0066FF', bg: '#EBF3FF' },
  [ROLES.DOCTOR]: { label: 'Doctor', color: '#10B981', bg: '#D1FAE5' },
  [ROLES.NURSE]: { label: 'Nurse', color: '#F59E0B', bg: '#FEF3C7' },
  [ROLES.PATIENT]: { label: 'Patient', color: '#EF4444', bg: '#FEE2E2' },
  [ROLES.PHARMACIST]: { label: 'Pharmacist', color: '#06B6D4', bg: '#CFFAFE' },
  [ROLES.LAB_TECH]: { label: 'Lab Tech', color: '#8B5CF6', bg: '#EDE9FE' },
  [ROLES.RECEPTIONIST]: { label: 'Receptionist', color: '#EC4899', bg: '#FCE7F3' },
  [ROLES.HR]: { label: 'HR Manager', color: '#14B8A6', bg: '#CCFBF1' },
};

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  if (!user) return null;

  const nav = navConfig[user.role] || [];
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  const roleInfo = roleLabels[user.role] || { label: user.role, color: '#0066FF', bg: '#EBF3FF' };

  return (
    <aside style={{
      position: 'fixed', left: 0, top: 0, bottom: 0,
      width: 'var(--sidebar-width)',
      background: 'var(--bg-sidebar)',
      display: 'flex', flexDirection: 'column',
      zIndex: 100, overflowY: 'auto',
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #0066FF, #06B6D4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, fontWeight: 700, color: '#fff',
          }}>M</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#fff', letterSpacing: '-0.3px' }}>MedCore</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase' }}>SaaS Platform</div>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div style={{ padding: '14px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: '50%',
            background: user.avatarBg, color: user.avatarColor || '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 700, flexShrink: 0,
          }}>{user.avatar}</div>
          <div style={{ overflow: 'hidden', flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', padding: '1px 8px',
              borderRadius: 99, fontSize: 10, fontWeight: 600,
              background: roleInfo.bg, color: roleInfo.color,
              marginTop: 2,
            }}>{roleInfo.label}</div>
          </div>
        </div>
        {user.hospital && (
          <div style={{ marginTop: 8, fontSize: 11, color: 'rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <Building2 size={10} />{user.hospital}
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto' }}>
        {nav.map((section, si) => (
          <div key={si} style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.1em', padding: '0 10px', marginBottom: 4 }}>
              {section.section}
            </div>
            {section.items.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path.split('/').length <= 2}
                  style={({ isActive }) => ({
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '8px 10px', borderRadius: 8,
                    fontSize: 13, fontWeight: 500,
                    color: isActive ? '#fff' : 'rgba(255,255,255,0.55)',
                    background: isActive ? 'var(--bg-sidebar-active)' : 'transparent',
                    textDecoration: 'none', marginBottom: 1,
                    transition: 'all 0.15s',
                    position: 'relative',
                  })}
                  onMouseEnter={e => { if (!e.currentTarget.style.background.includes('FF')) e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#fff'; }}
                  onMouseLeave={e => { const isAct = e.currentTarget.getAttribute('aria-current') === 'page'; if (!isAct) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; } }}
                >
                  <Icon size={16} />
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {item.badge && (
                    <span style={{ background: '#EF4444', color: '#fff', borderRadius: 99, padding: '1px 6px', fontSize: 10, fontWeight: 700 }}>{item.badge}</span>
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <button onClick={handleLogout} style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: 10,
          padding: '10px 12px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.12)',
          background: 'transparent', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer',
        }}>
          <LogOut size={16} />
          Logout
        </button>
        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.2)', textAlign: 'center', marginTop: 10 }}>MedCore v2.1 • Enterprise SaaS</div>
      </div>
    </aside>
  );
}
