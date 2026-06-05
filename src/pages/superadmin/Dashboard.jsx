import AppLayout from '../../components/layout/AppLayout';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Building2, Users, TrendingUp, DollarSign, CheckCircle, Clock, XCircle, ArrowUpRight, Globe, Zap } from 'lucide-react';
import { hospitals, revenueData, subscriptionPlans, patientsByDept } from '../../data/mockData';
import { useNavigate } from 'react-router-dom';

const COLORS = ['#0066FF', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

export default function SuperAdminDashboard() {
  const navigate = useNavigate();
  const activeHospitals = hospitals.filter(h => h.status === 'active').length;
  const pendingHospitals = hospitals.filter(h => h.status === 'pending').length;
  const totalRevenue = hospitals.reduce((s, h) => s + h.revenue, 0);
  const totalDoctors = hospitals.reduce((s, h) => s + h.doctors, 0);

  return (
    <AppLayout title="Super Admin Dashboard">
      {/* Stats */}
      <div className="stats-grid">
        {[
          { label: 'Total Hospitals', value: hospitals.length, icon: Building2, color: '#0066FF', bg: '#EBF3FF', change: '+2 this month', up: true },
          { label: 'Active Hospitals', value: activeHospitals, icon: CheckCircle, color: '#10B981', bg: '#D1FAE5', change: 'All operational', up: true },
          { label: 'Pending Approvals', value: pendingHospitals, icon: Clock, color: '#F59E0B', bg: '#FEF3C7', change: 'Needs review', up: false },
          { label: 'Total Doctors', value: totalDoctors, icon: Users, color: '#8B5CF6', bg: '#EDE9FE', change: '+12 this month', up: true },
          { label: 'Monthly Revenue', value: `$${(totalRevenue / 1000).toFixed(0)}K`, icon: DollarSign, color: '#10B981', bg: '#D1FAE5', change: '+18.2% vs last', up: true },
          { label: 'Global Patients', value: '3,780', icon: Globe, color: '#06B6D4', bg: '#CFFAFE', change: '+234 this week', up: true },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="stat-card">
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div className="stat-icon" style={{ background: s.bg }}>
                  <Icon size={18} color={s.color} />
                </div>
                <span className={`stat-change ${s.up ? 'up' : 'down'}`}>
                  <ArrowUpRight size={12} />{s.change}
                </span>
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <div className="font-semibold">Platform Revenue</div>
              <div className="text-sm text-muted">Last 7 months</div>
            </div>
            <span className="badge badge-success">+18.2%</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0066FF" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#0066FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F4F8" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
              <Tooltip formatter={(v) => [`$${v.toLocaleString()}`, 'Revenue']} contentStyle={{ borderRadius: 10, border: '1px solid #E5E7EB', boxShadow: '0 4px 16px rgba(0,0,0,0.08)', fontSize: 12 }} />
              <Area type="monotone" dataKey="revenue" stroke="#0066FF" strokeWidth={2} fill="url(#revGrad)" />
              <Area type="monotone" dataKey="expenses" stroke="#10B981" strokeWidth={2} fill="none" strokeDasharray="4 2" />
            </AreaChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-muted)' }}><div style={{ width: 10, height: 2, background: '#0066FF', borderRadius: 1 }} />Revenue</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-muted)' }}><div style={{ width: 10, height: 2, background: '#10B981', borderRadius: 1 }} />Expenses</div>
          </div>
        </div>

        {/* Plan Distribution */}
        <div className="card">
          <div style={{ marginBottom: 20 }}>
            <div className="font-semibold">Subscription Plans</div>
            <div className="text-sm text-muted">Active distribution</div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={subscriptionPlans} dataKey="hospitals" nameKey="name" cx="50%" cy="50%" outerRadius={60} innerRadius={35}>
                {subscriptionPlans.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
            {subscriptionPlans.map((p, i) => (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: COLORS[i] }} />
                  <span style={{ fontSize: 12, fontWeight: 500 }}>{p.name}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.hospitals} hospitals</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: COLORS[i] }}>${p.price}/mo</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hospitals Table */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div className="font-semibold">All Hospitals</div>
            <div className="text-sm text-muted">{hospitals.length} registered hospitals</div>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/super-admin/hospitals')}>View All</button>
        </div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Hospital</th>
                <th>Location</th>
                <th>Plan</th>
                <th>Doctors</th>
                <th>Patients</th>
                <th>Revenue</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {hospitals.map(h => (
                <tr key={h.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 34, height: 34, borderRadius: 9, background: '#EBF3FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#0066FF' }}>{h.logo}</div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{h.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{h.admin}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{h.location}</td>
                  <td><span className={`badge ${h.plan === 'Enterprise' ? 'badge-purple' : h.plan === 'Professional' ? 'badge-info' : 'badge-gray'}`}>{h.plan}</span></td>
                  <td style={{ fontWeight: 500 }}>{h.doctors}</td>
                  <td style={{ fontWeight: 500 }}>{h.patients.toLocaleString()}</td>
                  <td style={{ fontWeight: 600, color: 'var(--success)' }}>${h.revenue.toLocaleString()}</td>
                  <td>
                    <span className={`badge ${h.status === 'active' ? 'badge-success' : h.status === 'pending' ? 'badge-warning' : 'badge-danger'}`}>
                      {h.status.charAt(0).toUpperCase() + h.status.slice(1)}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-ghost btn-sm btn-icon" onClick={() => navigate('/super-admin/hospitals')}>
                      <ArrowUpRight size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
