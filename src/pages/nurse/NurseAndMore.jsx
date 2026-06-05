// NURSE DASHBOARD
import AppLayout from '../../components/layout/AppLayout';
import { icuBeds, patients, notifications } from '../../data/mockData';
import { Activity, Users, AlertTriangle, Heart } from 'lucide-react';

export function NurseDashboard() {
  const myPatients = patients.filter(p => ['P001','P005'].includes(p.id));
  const criticalBeds = icuBeds.filter(b => b.condition === 'critical' || b.condition === 'very-critical');

  return (
    <AppLayout title="Nurse Dashboard">
      <div style={{ marginBottom: 20, padding: '14px 18px', background: 'linear-gradient(135deg, #F59E0B, #FBBF24)', borderRadius: 'var(--radius-xl)', color: '#fff' }}>
        <div style={{ fontWeight: 700, fontSize: 17 }}>Good morning, Nurse Emily!</div>
        <div style={{ fontSize: 12, opacity: 0.85 }}>ICU Department • Shift: Morning 7AM–3PM</div>
      </div>

      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[
          { label: 'My Patients', value: myPatients.length, icon: Users, color: '#0066FF', bg: '#EBF3FF' },
          { label: 'Critical Alerts', value: criticalBeds.length, icon: AlertTriangle, color: '#EF4444', bg: '#FEE2E2' },
          { label: 'ICU Occupied', value: icuBeds.filter(b => b.status === 'occupied').length, icon: Heart, color: '#F59E0B', bg: '#FEF3C7' },
          { label: 'Vitals Due', value: 3, icon: Activity, color: '#10B981', bg: '#D1FAE5' },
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
          <div style={{ fontWeight: 700, marginBottom: 14 }}>My Patients Today</div>
          {myPatients.map(p => (
            <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', background: '#F8FAFC', borderRadius: 10, marginBottom: 8 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: p.avatarBg, color: p.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>{p.avatar}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.diagnosis}</div>
              </div>
              <span className={`badge ${p.status === 'critical' ? 'badge-danger' : 'badge-info'}`}>{p.status}</span>
            </div>
          ))}
        </div>

        <div className="card">
          <div style={{ fontWeight: 700, marginBottom: 14 }}>Critical ICU Alerts</div>
          {criticalBeds.map(bed => (
            <div key={bed.id} style={{ padding: '10px 12px', background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 10, marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontWeight: 700 }}>{bed.id}</span>
                <span className="badge badge-danger">{bed.condition}</span>
              </div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{bed.patient}</div>
              <div style={{ fontSize: 11, color: '#991B1B', marginTop: 2 }}>SpO2: {bed.oxygen}% · HR: {bed.heartRate}bpm · Temp: {bed.temp}°C</div>
              {bed.ventilator && <div style={{ fontSize: 11, fontWeight: 700, color: '#EF4444', marginTop: 4 }}>⚠ ON VENTILATOR</div>}
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}

// SUBSCRIPTIONS PAGE
import { subscriptionPlans } from '../../data/mockData';
import { Check } from 'lucide-react';

export function SubscriptionsPage() {
  return (
    <AppLayout title="Subscriptions">
      <div className="page-header">
        <div><div className="page-title">Subscription Plans</div><div className="page-subtitle">Manage platform pricing</div></div>
        <button className="btn btn-primary">+ Add Plan</button>
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        {subscriptionPlans.map((plan, i) => (
          <div key={plan.id} className="card" style={{ border: i === 1 ? '2px solid var(--primary)' : '1px solid var(--border)', position: 'relative' }}>
            {i === 1 && <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: 'var(--primary)', color: '#fff', padding: '2px 14px', borderRadius: 99, fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap' }}>Most Popular</div>}
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 17 }}>{plan.name}</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--primary)', marginTop: 4 }}>${plan.price}<span style={{ fontSize: 14, fontWeight: 400, color: 'var(--text-muted)' }}>/mo</span></div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{plan.hospitals} hospitals subscribed</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
              {plan.features.map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                  <Check size={13} color="var(--success)" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
            <button className={`btn ${i === 1 ? 'btn-primary' : 'btn-secondary'}`} style={{ width: '100%', justifyContent: 'center' }}>Edit Plan</button>
          </div>
        ))}
      </div>

      <div className="card">
        <div style={{ fontWeight: 700, marginBottom: 16 }}>Plan Revenue Summary</div>
        <div className="table-wrapper">
          <table className="table">
            <thead><tr><th>Plan</th><th>Hospitals</th><th>Price/mo</th><th>Monthly Revenue</th><th>Annual Revenue</th></tr></thead>
            <tbody>
              {subscriptionPlans.map(p => (
                <tr key={p.id}>
                  <td style={{ fontWeight: 600 }}>{p.name}</td>
                  <td>{p.hospitals}</td>
                  <td>${p.price}</td>
                  <td style={{ fontWeight: 700, color: 'var(--success)' }}>${(p.hospitals * p.price).toLocaleString()}</td>
                  <td style={{ fontWeight: 700 }}>${(p.hospitals * p.price * 12).toLocaleString()}</td>
                </tr>
              ))}
              <tr style={{ background: '#F8FAFC' }}>
                <td style={{ fontWeight: 800 }}>Total</td>
                <td style={{ fontWeight: 800 }}>{subscriptionPlans.reduce((s, p) => s + p.hospitals, 0)}</td>
                <td>—</td>
                <td style={{ fontWeight: 800, color: 'var(--success)' }}>${subscriptionPlans.reduce((s, p) => s + p.hospitals * p.price, 0).toLocaleString()}</td>
                <td style={{ fontWeight: 800 }}>${(subscriptionPlans.reduce((s, p) => s + p.hospitals * p.price, 0) * 12).toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}

// PRESCRIPTIONS PAGE
import { prescriptions } from '../../data/mockData';
import { Pill, Plus } from 'lucide-react';

export function PrescriptionsPage() {
  return (
    <AppLayout title="Prescriptions">
      <div className="page-header">
        <div><div className="page-title">Prescriptions</div><div className="page-subtitle">{prescriptions.length} prescriptions</div></div>
        <button className="btn btn-primary"><Plus size={15} />New Prescription</button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {prescriptions.map(p => (
          <div key={p.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{p.patient}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>By {p.doctor} · {p.date}</div>
              </div>
              <span className={`badge ${p.status === 'dispensed' ? 'badge-success' : 'badge-warning'}`}>{p.status}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
              {p.medicines.map((m, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', background: '#F8FAFC', borderRadius: 8 }}>
                  <Pill size={14} color="var(--primary)" />
                  <div style={{ flex: 1 }}>
                    <span style={{ fontWeight: 600, fontSize: 13 }}>{m.name}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 10 }}>{m.dosage} · {m.frequency} · {m.duration}</span>
                  </div>
                </div>
              ))}
            </div>
            {p.notes && <div style={{ fontSize: 12, color: 'var(--text-secondary)', padding: '8px 12px', background: '#FEF3C7', borderRadius: 8, borderLeft: '3px solid #F59E0B' }}>📝 {p.notes}</div>}
          </div>
        ))}
      </div>
    </AppLayout>
  );
}

export default NurseDashboard;
