import { useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import { Search, Plus, Star, Phone, Mail, Calendar, X, Edit } from 'lucide-react';
import { doctors } from '../../data/mockData';

export default function DoctorsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = doctors.filter(d =>
    (filter === 'all' || d.status === filter) &&
    (d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase()))
  );

  const statusColor = { online: '#10B981', offline: '#9CA3AF', busy: '#F59E0B' };

  return (
    <AppLayout title="Doctor Management">
      <div className="page-header">
        <div>
          <div className="page-title">Doctors</div>
          <div className="page-subtitle">{doctors.length} doctors registered</div>
        </div>
        <button className="btn btn-primary"><Plus size={15} />Add Doctor</button>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        <div className="search-bar" style={{ flex: 1 }}>
          <Search size={14} color="var(--text-muted)" />
          <input placeholder="Search doctors, specialty..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {['all', 'online', 'offline', 'busy'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`btn ${filter === f ? 'btn-primary' : 'btn-ghost'} btn-sm`} style={{ textTransform: 'capitalize' }}>{f}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 340px' : 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        <div style={{ display: selected ? 'flex' : 'contents', flexDirection: 'column', gap: 12 }}>
          {filtered.map(d => (
            <div key={d.id} className="card card-sm" style={{ cursor: 'pointer', border: selected?.id === d.id ? '2px solid var(--primary)' : '1px solid var(--border)', transition: 'all 0.15s' }}
              onClick={() => setSelected(d)}>
              <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                <div style={{ position: 'relative' }}>
                  <div style={{ width: 50, height: 50, borderRadius: '50%', background: d.avatarBg, color: d.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 700 }}>{d.avatar}</div>
                  <div style={{ position: 'absolute', bottom: 1, right: 1, width: 12, height: 12, borderRadius: '50%', background: statusColor[d.status], border: '2px solid #fff' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{d.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{d.specialty}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginTop: 2 }}>
                    <Star size={11} fill="#F59E0B" color="#F59E0B" />
                    <span style={{ fontSize: 12, fontWeight: 600 }}>{d.rating}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>• {d.experience}y exp</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--primary)' }}>${d.fee}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>per visit</div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 10 }}>
                {[['Patients', d.patients], ['Surgeries', d.surgeries], ['Consultations', d.consultations]].map(([l, v]) => (
                  <div key={l} style={{ background: '#F8FAFC', borderRadius: 8, padding: '7px', textAlign: 'center' }}>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>{v.toLocaleString()}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{l}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Calendar size={11} />{d.schedule}
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div className="card" style={{ position: 'sticky', top: 88 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <div style={{ fontWeight: 700 }}>Doctor Details</div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button className="btn btn-secondary btn-sm btn-icon"><Edit size={13} /></button>
                <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setSelected(null)}><X size={14} /></button>
              </div>
            </div>
            <div style={{ textAlign: 'center', marginBottom: 16, padding: '16px', background: '#F8FAFC', borderRadius: 12 }}>
              <div style={{ position: 'relative', display: 'inline-block', marginBottom: 8 }}>
                <div style={{ width: 60, height: 60, borderRadius: '50%', background: selected.avatarBg, color: selected.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700 }}>{selected.avatar}</div>
                <div style={{ position: 'absolute', bottom: 2, right: 2, width: 14, height: 14, borderRadius: '50%', background: statusColor[selected.status], border: '2px solid #fff' }} />
              </div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{selected.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selected.specialty} • {selected.department}</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3, marginTop: 4 }}>
                <Star size={13} fill="#F59E0B" color="#F59E0B" />
                <span style={{ fontWeight: 700, fontSize: 14 }}>{selected.rating}</span>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>rating</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
              {[['Experience', `${selected.experience} years`], ['Consultation Fee', `$${selected.fee}`], ['Schedule', selected.schedule], ['Current Patients', selected.patients], ['Total Surgeries', selected.surgeries], ['Total Consultations', selected.consultations.toLocaleString()], ['Phone', selected.phone], ['Email', selected.email]].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: 12, fontWeight: 500 }}>{k}</span>
                  <span style={{ fontWeight: 600 }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Qualifications</div>
              {selected.qualifications.map((q, i) => (
                <div key={i} style={{ padding: '5px 10px', background: '#EBF3FF', borderRadius: 6, fontSize: 12, color: '#0066FF', fontWeight: 500, marginBottom: 5 }}>{q}</div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}><Phone size={13} />Call</button>
              <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}><Calendar size={13} />Schedule</button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
