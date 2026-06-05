import AppLayout from '../../components/layout/AppLayout';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, Stethoscope, Calendar, DollarSign, Bed, AlertTriangle, TrendingUp, Clock, ArrowUpRight, CheckCircle } from 'lucide-react';
import { patients, doctors, appointments, revenueData, appointmentTrend, icuBeds, departments } from '../../data/mockData';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const admittedPatients = patients.filter(p => p.status === 'active').length;
  const criticalPatients = patients.filter(p => p.status === 'critical').length;
  const occupiedBeds = icuBeds.filter(b => b.status === 'occupied').length;
  const todayAppts = appointments.filter(a => a.date === '2024-01-25').length;

  return (
    <AppLayout title="Hospital Dashboard">
      {/* Stats */}
      <div className="stats-grid">
        {[
          { label: 'Total Patients', value: patients.length, icon: Users, color: '#0066FF', bg: '#EBF3FF', change: '+8 today', up: true },
          { label: 'Doctors On Duty', value: doctors.filter(d => d.status === 'online').length, icon: Stethoscope, color: '#10B981', bg: '#D1FAE5', change: `${doctors.length} total`, up: true },
          { label: "Today's Appointments", value: todayAppts, icon: Calendar, color: '#8B5CF6', bg: '#EDE9FE', change: '3 pending', up: true },
          { label: 'ICU Beds Occupied', value: `${occupiedBeds}/${icuBeds.length}`, icon: Bed, color: '#F59E0B', bg: '#FEF3C7', change: '2 available', up: false },
          { label: 'Critical Patients', value: criticalPatients, icon: AlertTriangle, color: '#EF4444', bg: '#FEE2E2', change: 'Monitor closely', up: false },
          { label: "Today's Revenue", value: '$18,240', icon: DollarSign, color: '#10B981', bg: '#D1FAE5', change: '+12.4% vs yesterday', up: true },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="stat-card">
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div className="stat-icon" style={{ background: s.bg }}>
                  <Icon size={18} color={s.color} />
                </div>
                <span className={`stat-change ${s.up ? 'up' : 'down'}`}>{s.change}</span>
              </div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        {/* Revenue Chart */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div><div className="font-semibold">Monthly Revenue</div><div className="text-sm text-muted">City General Hospital</div></div>
            <span className="badge badge-success"><TrendingUp size={11} />+18.2%</span>
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0066FF" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#0066FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F4F8" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}K`} />
              <Tooltip formatter={v => `$${v.toLocaleString()}`} contentStyle={{ borderRadius: 10, fontSize: 12 }} />
              <Area type="monotone" dataKey="revenue" stroke="#0066FF" strokeWidth={2} fill="url(#aGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Appointment Trend */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div><div className="font-semibold">Weekly Appointments</div><div className="text-sm text-muted">This week</div></div>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/admin/appointments')}>View All</button>
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={appointmentTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F4F8" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
              <Bar dataKey="appointments" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        {/* Today's Appointments */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div><div className="font-semibold">Today's Appointments</div><div className="text-sm text-muted">Jan 25, 2024</div></div>
            <span style={{ fontSize: 12, background: '#EBF3FF', color: '#0066FF', padding: '2px 8px', borderRadius: 99, fontWeight: 600 }}>{todayAppts} total</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {appointments.filter(a => a.date === '2024-01-25').map(a => (
              <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', background: '#F8FAFC', borderRadius: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#EBF3FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#0066FF', flexShrink: 0 }}>
                  {a.patient.split(' ').map(n => n[0]).join('')}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{a.patient}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{a.doctor} • {a.department}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{a.time}</div>
                  <span className={`badge ${a.status === 'confirmed' ? 'badge-success' : a.status === 'waiting' ? 'badge-warning' : a.status === 'in-progress' ? 'badge-info' : a.status === 'emergency' ? 'badge-danger' : 'badge-gray'}`} style={{ fontSize: 10 }}>
                    {a.status.charAt(0).toUpperCase() + a.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Departments */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div><div className="font-semibold">Departments</div><div className="text-sm text-muted">Patient distribution</div></div>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/admin/departments')}>Manage</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {departments.slice(0, 6).map((d, i) => {
              const colors = ['#0066FF', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444', '#06B6D4'];
              const pct = Math.round((d.patients / 267) * 100);
              return (
                <div key={d.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span style={{ fontSize: 12, fontWeight: 500 }}>{d.name}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{d.patients} patients</span>
                      <span style={{ fontSize: 11, fontWeight: 600, color: colors[i] }}>{pct}%</span>
                    </div>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${pct}%`, background: colors[i] }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Patients */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div><div className="font-semibold">Recent Patients</div><div className="text-sm text-muted">Latest admissions</div></div>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/admin/patients')}>View All</button>
        </div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr><th>Patient</th><th>Department</th><th>Doctor</th><th>Admitted</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {patients.slice(0, 5).map(p => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: p.avatarBg, color: p.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>{p.avatar}</div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.id} • {p.age}y {p.gender[0]}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: 12 }}>{p.department}</td>
                  <td style={{ fontSize: 12 }}>{p.doctor}</td>
                  <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.admitted}</td>
                  <td>
                    <span className={`badge ${p.status === 'active' ? 'badge-info' : p.status === 'critical' ? 'badge-danger' : 'badge-success'}`}>
                      {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                    </span>
                  </td>
                  <td><button className="btn btn-ghost btn-sm btn-icon" onClick={() => navigate('/admin/patients')}><ArrowUpRight size={14} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
