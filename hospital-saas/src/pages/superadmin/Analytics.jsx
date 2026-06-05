import AppLayout from '../../components/layout/AppLayout';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { revenueData, patientsByDept, appointmentTrend, hospitals, subscriptionPlans } from '../../data/mockData';

const COLORS = ['#0066FF', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

const saasGrowth = [
  { month: 'Jul', hospitals: 42, revenue: 185000 },
  { month: 'Aug', hospitals: 44, revenue: 198000 },
  { month: 'Sep', hospitals: 46, revenue: 212000 },
  { month: 'Oct', hospitals: 49, revenue: 225000 },
  { month: 'Nov', hospitals: 52, revenue: 241000 },
  { month: 'Dec', hospitals: 54, revenue: 259000 },
  { month: 'Jan', hospitals: 55, revenue: 284000 },
];

export default function SaaSAnalytics() {
  return (
    <AppLayout title="SaaS Analytics">
      <div className="page-header">
        <div>
          <div className="page-title">Platform Analytics</div>
          <div className="page-subtitle">Real-time performance across all hospitals</div>
        </div>
        <button className="btn btn-primary btn-sm">Export Report</button>
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <div style={{ marginBottom: 16 }}>
            <div className="font-semibold">Revenue vs Expenses</div>
            <div className="text-sm text-muted">Monthly platform P&L</div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F4F8" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}K`} />
              <Tooltip formatter={v => `$${v.toLocaleString()}`} contentStyle={{ borderRadius: 10, fontSize: 12 }} />
              <Bar dataKey="revenue" fill="#0066FF" radius={[4, 4, 0, 0]} name="Revenue" />
              <Bar dataKey="expenses" fill="#E5E7EB" radius={[4, 4, 0, 0]} name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div style={{ marginBottom: 16 }}>
            <div className="font-semibold">Hospital Growth</div>
            <div className="text-sm text-muted">Onboarding trend</div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={saasGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F4F8" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
              <Line type="monotone" dataKey="hospitals" stroke="#10B981" strokeWidth={2.5} dot={{ r: 4, fill: '#10B981' }} name="Hospitals" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid-3" style={{ marginBottom: 20 }}>
        <div className="card">
          <div style={{ marginBottom: 16 }}>
            <div className="font-semibold">Plan Distribution</div>
            <div className="text-sm text-muted">By subscription type</div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={subscriptionPlans} dataKey="hospitals" nameKey="name" cx="50%" cy="50%" outerRadius={60} innerRadius={30} paddingAngle={3}>
                {subscriptionPlans.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
            {subscriptionPlans.map((p, i) => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: COLORS[i] }} />
                  <span style={{ fontSize: 12 }}>{p.name}</span>
                </div>
                <span style={{ fontSize: 12, fontWeight: 600 }}>{p.hospitals}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div style={{ marginBottom: 16 }}>
            <div className="font-semibold">Patients by Dept</div>
            <div className="text-sm text-muted">Cross-hospital total</div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={patientsByDept} dataKey="count" nameKey="dept" cx="50%" cy="50%" outerRadius={60} paddingAngle={2}>
                {patientsByDept.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
            {patientsByDept.map(d => (
              <div key={d.dept} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: d.color }} />
                <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{d.dept}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div style={{ marginBottom: 16 }}>
            <div className="font-semibold">Appointment Trend</div>
            <div className="text-sm text-muted">This week</div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={appointmentTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F4F8" />
              <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
              <Bar dataKey="appointments" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Hospitals Table */}
      <div className="card">
        <div style={{ marginBottom: 16 }}>
          <div className="font-semibold">Top Performing Hospitals</div>
          <div className="text-sm text-muted">By monthly revenue</div>
        </div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr><th>#</th><th>Hospital</th><th>Plan</th><th>Doctors</th><th>Patients</th><th>Revenue</th><th>Performance</th></tr>
            </thead>
            <tbody>
              {[...hospitals].sort((a, b) => b.revenue - a.revenue).filter(h => h.status === 'active').map((h, i) => (
                <tr key={h.id}>
                  <td style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: 12 }}>#{i + 1}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 30, height: 30, borderRadius: 8, background: '#EBF3FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#0066FF' }}>{h.logo}</div>
                      <span style={{ fontWeight: 600, fontSize: 13 }}>{h.name}</span>
                    </div>
                  </td>
                  <td><span className={`badge ${h.plan === 'Enterprise' ? 'badge-purple' : h.plan === 'Professional' ? 'badge-info' : 'badge-gray'}`}>{h.plan}</span></td>
                  <td>{h.doctors}</td>
                  <td>{h.patients.toLocaleString()}</td>
                  <td style={{ fontWeight: 700, color: 'var(--success)' }}>${h.revenue.toLocaleString()}</td>
                  <td style={{ width: 120 }}>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${(h.revenue / 284000) * 100}%`, background: 'var(--primary)' }} />
                    </div>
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
