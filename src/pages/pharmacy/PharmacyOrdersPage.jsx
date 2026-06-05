import { useMemo, useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import { prescriptions } from '../../data/mockData';
import { ClipboardList, Pill, CheckCircle, AlertTriangle, Plus } from 'lucide-react';

export default function PharmacyOrdersPage() {
  const [orders, setOrders] = useState(prescriptions);

  const totalOrders = orders.length;
  const pending = orders.filter(o => o.status === 'pending').length;
  const dispensed = orders.filter(o => o.status === 'dispensed').length;

  const topActive = useMemo(() => orders.filter(o => o.status === 'pending').slice(0, 5), [orders]);

  const markDispensed = (id) => setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'dispensed' } : o));

  return (
    <AppLayout title="Pharmacy Orders">
      <div className="page-header">
        <div>
          <div className="page-title">Pharmacy Orders</div>
          <div className="page-subtitle">Track prescription fulfillment and dispense queue.</div>
        </div>
        <button className="btn btn-primary">
          <Plus size={14} /> New Order
        </button>
      </div>

      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[
          { label: 'Total Orders', value: totalOrders, icon: ClipboardList, color: '#0066FF', bg: '#EBF3FF' },
          { label: 'Pending', value: pending, icon: AlertTriangle, color: '#F59E0B', bg: '#FEF3C7' },
          { label: 'Dispensed', value: dispensed, icon: CheckCircle, color: '#10B981', bg: '#D1FAE5' },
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

      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr><th>Order</th><th>Patient</th><th>Doctor</th><th>Date</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.patient}</td>
                  <td>{order.doctor}</td>
                  <td>{order.date}</td>
                  <td>
                    <span className={`badge ${order.status === 'dispensed' ? 'badge-success' : 'badge-warning'}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>
                    {order.status === 'pending' ? (
                      <button className="btn btn-secondary btn-sm" onClick={() => markDispensed(order.id)}>Mark Dispensed</button>
                    ) : (
                      <button className="btn btn-ghost btn-sm" disabled>Dispensed</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {topActive.length > 0 && (
        <div className="card" style={{ marginTop: 20 }}>
          <div style={{ fontWeight: 700, marginBottom: 12 }}>Pending Prescription Queue</div>
          <div style={{ display: 'grid', gap: 12 }}>
            {topActive.map(order => (
              <div key={order.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, background: '#F8FAFC', borderRadius: 14 }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{order.patient} · {order.doctor}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{order.date}</div>
                </div>
                <button className="btn btn-primary btn-sm" onClick={() => markDispensed(order.id)}>Dispense</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </AppLayout>
  );
}
