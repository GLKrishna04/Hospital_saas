import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import { doctors, patients, appointments } from '../../data/mockData';
import { Users, BarChart3, Calendar, ClipboardList, Bell } from 'lucide-react';

const sections = [
  { path: '/hr', label: 'Dashboard' },
  { path: '/hr/employees', label: 'Employees' },
  { path: '/hr/payroll', label: 'Payroll' },
  { path: '/hr/attendance', label: 'Attendance' },
  { path: '/hr/notifications', label: 'Notifications' },
];

export default function HRDashboard() {
  const location = useLocation();
  const currentPath = location.pathname;
  const activeSection = useMemo(() => sections.find(s => s.path === currentPath) || sections[0], [currentPath]);

  const activeDoctors = doctors.filter(d => d.status === 'online').length;
  const activePatients = patients.filter(p => p.status === 'active').length;
  const upcomingHires = 3;

  return (
    <AppLayout title={`HR - ${activeSection.label}`}>
      <div className="page-header">
        <div>
          <div className="page-title">HR Management</div>
          <div className="page-subtitle">Review employee status, payroll, and staffing metrics.</div>
        </div>
      </div>

      {activeSection.path === '/hr' && (
        <>
          <div className="stats-grid" style={{ marginBottom: 20 }}>
            {[
              { label: 'Active Staff', value: activeDoctors + 12, icon: Users, color: '#0066FF', bg: '#EBF3FF' },
              { label: 'Employees On Duty', value: activeDoctors, icon: Calendar, color: '#10B981', bg: '#D1FAE5' },
              { label: 'Open Roles', value: upcomingHires, icon: ClipboardList, color: '#F59E0B', bg: '#FEF3C7' },
              { label: 'Staff Metrics', value: '85%', icon: BarChart3, color: '#8B5CF6', bg: '#EDE9FE' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="stat-card">
                  <div className="stat-icon" style={{ background: item.bg }}><Icon size={18} color={item.color} /></div>
                  <div className="stat-value">{item.value}</div>
                  <div className="stat-label">{item.label}</div>
                </div>
              );
            })}
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div><div className="font-semibold">Headcount overview</div><div className="text-sm text-muted">By department and role</div></div>
              <button className="btn btn-secondary btn-sm">View employees</button>
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              {['Doctors', 'Nurses', 'Pharmacists', 'Lab Techs'].map((role, index) => (
                <div key={role} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 14, background: '#F8FAFC' }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{role}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{20 - index * 3} employees</div>
                  </div>
                  <span className="badge badge-gray">{index % 2 === 0 ? 'Stable' : 'Hiring'}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeSection.path === '/hr/employees' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div><div className="font-semibold">Employees</div><div className="text-sm text-muted">HR employee directory</div></div>
            <button className="btn btn-primary btn-sm">Add Employee</button>
          </div>
          <div className="table-wrapper">
            <table className="table">
              <thead><tr><th>Name</th><th>Role</th><th>Department</th><th>Status</th></tr></thead>
              <tbody>
                {doctors.slice(0, 5).map(doc => (
                  <tr key={doc.id}>
                    <td>{doc.name}</td>
                    <td>Doctor</td>
                    <td>{doc.department}</td>
                    <td><span className={`badge ${doc.status === 'online' ? 'badge-success' : 'badge-gray'}`}>{doc.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSection.path === '/hr/payroll' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div><div className="font-semibold">Payroll</div><div className="text-sm text-muted">Payroll summary for this period</div></div>
            <button className="btn btn-primary btn-sm">Run payroll</button>
          </div>
          <div style={{ display: 'grid', gap: 12 }}>
            {['January', 'February', 'March'].map(month => (
              <div key={month} style={{ padding: 14, borderRadius: 14, background: '#F8FAFC', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{month}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Processed payroll for 42 staff</div>
                </div>
                <span className="badge badge-success">Completed</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSection.path === '/hr/attendance' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div><div className="font-semibold">Attendance</div><div className="text-sm text-muted">Check attendance status for staff</div></div>
            <button className="btn btn-primary btn-sm">Review Today</button>
          </div>
          <div style={{ display: 'grid', gap: 12 }}>
            {['Doctors', 'Nurses', 'Pharmacists', 'Techs'].map(group => (
              <div key={group} style={{ padding: 14, borderRadius: 14, background: '#F8FAFC', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{group}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>98% present</div>
                </div>
                <span className="badge badge-success">Good</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSection.path === '/hr/notifications' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div><div className="font-semibold">Notifications</div><div className="text-sm text-muted">HR alerts and reminders</div></div>
            <button className="btn btn-secondary btn-sm">Mark all read</button>
          </div>
          <div style={{ display: 'grid', gap: 12 }}>
            {[
              { id: 1, title: 'Monthly payroll report ready', detail: 'Review before EOD.' },
              { id: 2, title: 'New hire approval needed', detail: 'Candidate for nursing team.' },
              { id: 3, title: 'Compliance deadline', detail: 'Submit training records.' },
            ].map(note => (
              <div key={note.id} style={{ padding: 14, borderRadius: 14, background: '#F8FAFC' }}>
                <div style={{ fontWeight: 600 }}>{note.title}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{note.detail}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </AppLayout>
  );
}
