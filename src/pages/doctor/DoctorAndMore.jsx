// Doctor Dashboard
import AppLayout from '../../components/layout/AppLayout';
import { appointments, patients, labTests, prescriptions } from '../../data/mockData';
import { Calendar, Users, ClipboardList, Activity, ArrowUpRight, Star } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function DoctorDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const myAppts = appointments.filter(a => a.doctor === 'Dr. James Wilson');
  const myPatients = patients.filter(p => p.doctor === 'Dr. James Wilson');
  const todayAppts = myAppts.filter(a => a.date === '2024-01-25');

  const weekData = [
    { day: 'Mon', patients: 8 }, { day: 'Tue', patients: 12 }, { day: 'Wed', patients: 10 },
    { day: 'Thu', patients: 15 }, { day: 'Fri', patients: 11 }, { day: 'Sat', patients: 5 }, { day: 'Sun', patients: 0 },
  ];

  return (
    <AppLayout title="Doctor Dashboard">
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24, padding: '18px 20px', background: 'linear-gradient(135deg, #0066FF, #06B6D4)', borderRadius: 'var(--radius-xl)', color: '#fff' }}>
        <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700 }}>JW</div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Good morning, Dr. Wilson!</div>
          <div style={{ fontSize: 13, opacity: 0.8 }}>Cardiology • {todayAppts.length} appointments today</div>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4 }}>
          <Star size={16} fill="#FCD34D" color="#FCD34D" />
          <span style={{ fontWeight: 700, fontSize: 16 }}>4.9</span>
          <span style={{ fontSize: 12, opacity: 0.7 }}>rating</span>
        </div>
      </div>

      <div className="stats-grid" style={{ marginBottom: 24 }}>
        {[
          { label: "Today's Appointments", value: todayAppts.length, icon: Calendar, color: '#0066FF', bg: '#EBF3FF' },
          { label: 'My Patients', value: myPatients.length, icon: Users, color: '#10B981', bg: '#D1FAE5' },
          { label: 'Pending Reports', value: 3, icon: ClipboardList, color: '#F59E0B', bg: '#FEF3C7' },
          { label: 'Surgeries This Month', value: 8, icon: Activity, color: '#8B5CF6', bg: '#EDE9FE' },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="stat-card">
              <div className="stat-icon" style={{ background: s.bg }}><Icon size={18} color={s.color} /></div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={{ fontWeight: 700 }}>Today's Schedule</div>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/doctor/appointments')}>View All</button>
          </div>
          {todayAppts.map(a => (
            <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', background: '#F8FAFC', borderRadius: 10, marginBottom: 8 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#EBF3FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#0066FF' }}>
                {a.patient.split(' ').map(n => n[0]).join('')}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{a.patient}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{a.type} • {a.notes}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 12, fontWeight: 700 }}>{a.time}</div>
                <span className={`badge ${a.status === 'confirmed' ? 'badge-success' : a.status === 'in-progress' ? 'badge-info' : 'badge-warning'}`} style={{ fontSize: 10 }}>{a.status}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <div style={{ marginBottom: 16, fontWeight: 700 }}>Weekly Patient Load</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weekData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F4F8" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
              <Bar dataKey="patients" fill="#0066FF" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </AppLayout>
  );
}

// Patient Dashboard
export function PatientDashboard() {
  const navigate = useNavigate();
  const myAppts = appointments.filter(a => a.patient === 'John Smith');
  const upcomingAppts = myAppts.filter(a => a.status === 'confirmed');

  return (
    <AppLayout title="My Health">
      <div style={{ marginBottom: 24, padding: '18px 20px', background: 'linear-gradient(135deg, #EF4444, #F97316)', borderRadius: 'var(--radius-xl)', color: '#fff' }}>
        <div style={{ fontSize: 18, fontWeight: 700 }}>Hello, John Smith!</div>
        <div style={{ fontSize: 13, opacity: 0.85 }}>Patient ID: P001 • Blood: O+ • DOB: 1979-03-15</div>
      </div>

      <div className="stats-grid" style={{ marginBottom: 24 }}>
        {[
          { label: 'Upcoming Appointments', value: upcomingAppts.length },
          { label: 'Prescriptions Active', value: 3 },
          { label: 'Lab Reports', value: 2 },
          { label: 'Outstanding Bills', value: '$0' },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{ fontWeight: 700, marginBottom: 14 }}>My Appointments</div>
          {myAppts.map(a => (
            <div key={a.id} style={{ padding: '10px 12px', background: '#F8FAFC', borderRadius: 10, marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontWeight: 600, fontSize: 13 }}>{a.doctor}</span>
                <span className={`badge ${a.status === 'confirmed' ? 'badge-success' : 'badge-gray'}`} style={{ fontSize: 10 }}>{a.status}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{a.department} • {a.date} at {a.time}</div>
            </div>
          ))}
          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }} onClick={() => navigate('/patient/book')}>+ Book New Appointment</button>
        </div>
        <div className="card">
          <div style={{ fontWeight: 700, marginBottom: 14 }}>My Health Info</div>
          {[['Blood Group', 'O+'], ['Allergies', 'Penicillin, Aspirin'], ['Chronic Conditions', 'Diabetes Type 2, Hypertension'], ['Primary Doctor', 'Dr. James Wilson'], ['Department', 'Cardiology'], ['Insurance', 'Blue Cross Blue Shield']].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
              <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{k}</span>
              <span style={{ fontWeight: 600, maxWidth: 200, textAlign: 'right' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}

// Notifications Page
import { notifications } from '../../data/mockData';

export function NotificationsPage() {
  return (
    <AppLayout title="Notifications">
      <div className="page-header">
        <div><div className="page-title">Notifications</div><div className="page-subtitle">{notifications.filter(n => !n.read).length} unread</div></div>
        <button className="btn btn-secondary btn-sm">Mark All Read</button>
      </div>
      <div className="card" style={{ padding: 0, maxWidth: 700 }}>
        {notifications.map(n => (
          <div key={n.id} style={{ display: 'flex', gap: 14, padding: '16px 20px', borderBottom: '1px solid var(--border)', background: n.read ? 'transparent' : '#F8FAFF', alignItems: 'flex-start' }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12, flexShrink: 0,
              background: n.type === 'emergency' ? '#FEE2E2' : n.type === 'pharmacy' ? '#CFFAFE' : n.type === 'billing' ? '#D1FAE5' : '#EBF3FF',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
            }}>
              {n.type === 'emergency' ? '🚨' : n.type === 'appointment' ? '📅' : n.type === 'pharmacy' ? '💊' : n.type === 'billing' ? '💰' : n.type === 'lab' ? '🧪' : '🏥'}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{n.title}</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>{n.message}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>{n.time}</div>
            </div>
            {!n.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)', marginTop: 6, flexShrink: 0 }} />}
          </div>
        ))}
      </div>
    </AppLayout>
  );
}

// Inventory Page
import { inventory } from '../../data/mockData';

export function InventoryPage() {
  return (
    <AppLayout title="Inventory">
      <div className="page-header">
        <div><div className="page-title">Equipment & Inventory</div><div className="page-subtitle">{inventory.length} items tracked</div></div>
        <button className="btn btn-primary"><span style={{ fontSize: 18, lineHeight: 1 }}>+</span> Add Item</button>
      </div>
      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrapper">
          <table className="table">
            <thead><tr><th>Equipment</th><th>Category</th><th>Department</th><th>Qty</th><th>Value</th><th>Last Maintained</th><th>Next Maintenance</th><th>Status</th></tr></thead>
            <tbody>
              {inventory.map(item => (
                <tr key={item.id}>
                  <td><div style={{ fontWeight: 600, fontSize: 13 }}>{item.name}</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{item.id}</div></td>
                  <td><span className="badge badge-gray">{item.category}</span></td>
                  <td style={{ fontSize: 12 }}>{item.department}</td>
                  <td style={{ fontWeight: 700 }}>{item.quantity}</td>
                  <td style={{ fontWeight: 600 }}>${item.value.toLocaleString()}</td>
                  <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.lastMaintenance}</td>
                  <td style={{ fontSize: 12, color: new Date(item.nextMaintenance) <= new Date('2024-02-01') ? 'var(--danger)' : 'var(--text-muted)' }}>{item.nextMaintenance}</td>
                  <td><span className={`badge ${item.status === 'operational' ? 'badge-success' : 'badge-warning'}`}>{item.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}

// Departments Page
import { departments } from '../../data/mockData';

export function DepartmentsPage() {
  return (
    <AppLayout title="Departments">
      <div className="page-header">
        <div><div className="page-title">Departments</div><div className="page-subtitle">{departments.length} active departments</div></div>
        <button className="btn btn-primary">+ Add Department</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {departments.map((d, i) => {
          const colors = ['#0066FF', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444', '#06B6D4', '#EC4899', '#6B7280'];
          return (
            <div key={d.id} className="card card-sm" style={{ borderTop: `3px solid ${colors[i % colors.length]}` }}>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{d.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 14 }}>Head: {d.head}</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                {[['Beds', d.beds], ['Staff', d.staff], ['Patients', d.patients]].map(([l, v]) => (
                  <div key={l} style={{ background: '#F8FAFC', borderRadius: 8, padding: '8px', textAlign: 'center' }}>
                    <div style={{ fontSize: 16, fontWeight: 800 }}>{v}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </AppLayout>
  );
}

// Generic settings page
export function SettingsPage() {
  return (
    <AppLayout title="Settings">
      <div className="page-header">
        <div><div className="page-title">Settings</div><div className="page-subtitle">Platform configuration</div></div>
      </div>
      <div className="grid-2">
        {['General', 'Notifications', 'Security', 'Billing', 'Integrations', 'White-label'].map(section => (
          <div key={section} className="card">
            <div style={{ fontWeight: 700, marginBottom: 12 }}>{section} Settings</div>
            {[1,2,3].map(i => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>Setting option {i}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Configure {section.toLowerCase()} option {i}</div>
                </div>
                <div style={{ width: 40, height: 22, borderRadius: 11, background: i === 1 ? '#0066FF' : '#E5E7EB', position: 'relative', cursor: 'pointer' }}>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#fff', position: 'absolute', top: 2, [i === 1 ? 'right' : 'left']: 2, transition: 'all 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </AppLayout>
  );
}

export default DoctorDashboard;
