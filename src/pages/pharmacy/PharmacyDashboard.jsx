import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Package, AlertTriangle, ClipboardList, ShoppingCart, TrendingUp, Plus, Bell } from 'lucide-react';
import { medicines } from '../../data/mockData';

const salesData = [
  { day: 'Mon', orders: 24 },
  { day: 'Tue', orders: 32 },
  { day: 'Wed', orders: 29 },
  { day: 'Thu', orders: 37 },
  { day: 'Fri', orders: 41 },
  { day: 'Sat', orders: 46 },
  { day: 'Sun', orders: 34 },
];

export default function PharmacyDashboard() {
  const navigate = useNavigate();
  const totalMedicines = medicines.length;
  const lowStock = medicines.filter(m => m.status === 'low-stock').length;
  const criticalStock = medicines.filter(m => m.status === 'critical').length;
  const expiringSoon = medicines.filter(m => new Date(m.expiry) <= new Date(Date.now() + 1000 * 60 * 60 * 24 * 45)).length;

  const topAlerts = useMemo(() => {
    return medicines
      .slice()
      .sort((a, b) => {
        const order = { critical: 0, 'low-stock': 1, 'in-stock': 2 };
        return order[a.status] - order[b.status] || a.stock - b.stock;
      })
      .slice(0, 5);
  }, []);

  return (
    <AppLayout title="Pharmacy Dashboard">
      <div className="page-header">
        <div>
          <div className="page-title">Pharmacy Dashboard</div>
          <div className="page-subtitle">Track inventory, dispense orders, and expiry alerts.</div>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/pharmacy/inventory')}>
          <Plus size={14} /> Manage Inventory
        </button>
      </div>

      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[
          { label: 'Total Medicines', value: totalMedicines, icon: Package, color: '#0066FF', bg: '#EBF3FF', note: 'All stocked items' },
          { label: 'Low Stock', value: lowStock, icon: AlertTriangle, color: '#F59E0B', bg: '#FEF3C7', note: 'Need reorder soon' },
          { label: 'Critical Alerts', value: criticalStock, icon: Bell, color: '#EF4444', bg: '#FEE2E2', note: 'Immediate attention' },
          { label: 'Expiring Soon', value: expiringSoon, icon: ClipboardList, color: '#10B981', bg: '#D1FAE5', note: 'Next 45 days' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="stat-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div className="stat-icon" style={{ background: item.bg }}>
                  <Icon size={18} color={item.color} />
                </div>
                <span className="stat-change">{item.note}</span>
              </div>
              <div className="stat-value">{item.value}</div>
              <div className="stat-label">{item.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div>
              <div className="font-semibold">Weekly Dispense Orders</div>
              <div className="text-sm text-muted">Pharmacy activity</div>
            </div>
            <span className="badge badge-success"><TrendingUp size={11} /> Active</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={salesData} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="pharmacyOrders" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0066FF" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#0066FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F4F8" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
              <Area type="monotone" dataKey="orders" stroke="#0066FF" strokeWidth={2} fill="url(#pharmacyOrders)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <div className="font-semibold">Top Inventory Alerts</div>
                <div className="text-sm text-muted">Priority medicines</div>
              </div>
              <button className="btn btn-secondary btn-sm" onClick={() => navigate('/pharmacy/inventory')}>
                View inventory
              </button>
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              {topAlerts.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '12px 14px', borderRadius: 14, background: '#F8FAFC' }}>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.category} • {item.stock} units</div>
                  </div>
                  <span className={`badge ${item.status === 'critical' ? 'badge-danger' : 'badge-warning'}`} style={{ alignSelf: 'center' }}>
                    {item.status.replace('-', ' ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/pharmacy/orders')}>
              <ShoppingCart size={14} /> Process Orders
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/pharmacy/alerts')}>
              <AlertTriangle size={14} /> View Alerts
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div className="font-semibold">Expiring Soon</div>
            <div className="text-sm text-muted">Medicines expiring within 45 days</div>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/pharmacy/inventory')}>
            Review stock
          </button>
        </div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Medicine</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Expiry</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {medicines
                .filter(m => new Date(m.expiry) <= new Date(Date.now() + 1000 * 60 * 60 * 24 * 45))
                .slice(0, 5)
                .map(m => (
                  <tr key={m.id}>
                    <td>{m.name}</td>
                    <td><span className="badge badge-gray">{m.category}</span></td>
                    <td>{m.stock}</td>
                    <td>{m.expiry}</td>
                    <td><span className={`badge ${m.status === 'critical' ? 'badge-danger' : m.status === 'low-stock' ? 'badge-warning' : 'badge-success'}`}>{m.status.replace('-', ' ')}</span></td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
