// ======== APPOINTMENTS ========
import { useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import { Search, Plus, Calendar, Clock, X, Check, Phone } from 'lucide-react';
import { appointments as initialAppts } from '../../data/mockData';

export function AppointmentsPage() {
  const [appts, setAppts] = useState(initialAppts);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = appts.filter(a =>
    (filter === 'all' || a.status === filter) &&
    (a.patient.toLowerCase().includes(search.toLowerCase()) || a.doctor.toLowerCase().includes(search.toLowerCase()))
  );

  const statusColors = { confirmed: 'badge-success', waiting: 'badge-warning', 'in-progress': 'badge-info', cancelled: 'badge-gray', emergency: 'badge-danger' };

  return (
    <AppLayout title="Appointments">
      <div className="page-header">
        <div>
          <div className="page-title">Appointments</div>
          <div className="page-subtitle">{appts.length} total appointments</div>
        </div>
        <button className="btn btn-primary"><Plus size={15} />Book Appointment</button>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <div className="search-bar" style={{ flex: 1, minWidth: 200 }}>
          <Search size={14} color="var(--text-muted)" />
          <input placeholder="Search patient or doctor..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {['all', 'confirmed', 'waiting', 'in-progress', 'cancelled', 'emergency'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`btn ${filter === f ? 'btn-primary' : 'btn-ghost'} btn-sm`} style={{ textTransform: 'capitalize' }}>
            {f.replace('-', ' ')}
          </button>
        ))}
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr><th>Token</th><th>Patient</th><th>Doctor</th><th>Department</th><th>Date & Time</th><th>Type</th><th>Fee</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a.id}>
                  <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, background: '#F8FAFC', padding: '2px 8px', borderRadius: 6, fontWeight: 700 }}>{a.token}</span></td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#EBF3FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#0066FF' }}>
                        {a.patient.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{a.patient}</span>
                    </div>
                  </td>
                  <td style={{ fontSize: 12 }}>{a.doctor}</td>
                  <td style={{ fontSize: 12 }}>{a.department}</td>
                  <td>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{a.date}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{a.time}</div>
                  </td>
                  <td><span className="badge badge-gray" style={{ textTransform: 'capitalize' }}>{a.type}</span></td>
                  <td style={{ fontWeight: 600 }}>${a.fee}</td>
                  <td><span className={`badge ${statusColors[a.status] || 'badge-gray'}`}>{a.status.replace('-', ' ')}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="btn btn-success btn-sm btn-icon" title="Confirm"><Check size={12} /></button>
                      <button className="btn btn-danger btn-sm btn-icon" title="Cancel"><X size={12} /></button>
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
