import { useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import { Building2, Search, Plus, CheckCircle, XCircle, Clock, Eye, Edit, Trash2, Phone, Mail, Bed, Users } from 'lucide-react';
import { hospitals } from '../../data/mockData';

export default function HospitalManagement() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [list, setList] = useState(hospitals);

  const filtered = list.filter(h =>
    (filter === 'all' || h.status === filter) &&
    h.name.toLowerCase().includes(search.toLowerCase())
  );

  const approve = (id) => setList(l => l.map(h => h.id === id ? { ...h, status: 'active' } : h));
  const reject = (id) => setList(l => l.map(h => h.id === id ? { ...h, status: 'rejected' } : h));

  return (
    <AppLayout title="Hospital Management">
      <div className="page-header">
        <div>
          <div className="page-title">Hospitals</div>
          <div className="page-subtitle">{list.length} hospitals on the platform</div>
        </div>
        <button className="btn btn-primary"><Plus size={15} />Add Hospital</button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <div className="search-bar" style={{ flex: 1, minWidth: 200 }}>
          <Search size={14} color="var(--text-muted)" />
          <input placeholder="Search hospitals..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {['all', 'active', 'pending', 'rejected'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`btn ${filter === f ? 'btn-primary' : 'btn-ghost'} btn-sm`}
            style={{ textTransform: 'capitalize' }}>
            {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            <span style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 99, padding: '0 5px', fontSize: 10 }}>
              {f === 'all' ? list.length : list.filter(h => h.status === f).length}
            </span>
          </button>
        ))}
      </div>

      <div className="grid-2">
        {/* Hospital Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map(h => (
            <div key={h.id} className="card card-sm" style={{ cursor: 'pointer', border: selected?.id === h.id ? '2px solid var(--primary)' : '1px solid var(--border)', transition: 'all 0.15s' }}
              onClick={() => setSelected(h)}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: '#EBF3FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: '#0066FF' }}>{h.logo}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{h.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{h.location}</div>
                  </div>
                </div>
                <span className={`badge ${h.status === 'active' ? 'badge-success' : h.status === 'pending' ? 'badge-warning' : 'badge-danger'}`}>
                  {h.status.charAt(0).toUpperCase() + h.status.slice(1)}
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 10 }}>
                {[
                  { label: 'Beds', value: h.beds, icon: Bed },
                  { label: 'Doctors', value: h.doctors, icon: Users },
                  { label: 'Patients', value: h.patients, icon: Users },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} style={{ background: '#F8FAFC', borderRadius: 8, padding: '8px 10px', textAlign: 'center' }}>
                    <div style={{ fontSize: 15, fontWeight: 700 }}>{value}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{label}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className={`badge ${h.plan === 'Enterprise' ? 'badge-purple' : h.plan === 'Professional' ? 'badge-info' : 'badge-gray'}`}>{h.plan}</span>
                {h.status === 'pending' && (
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-success btn-sm" onClick={e => { e.stopPropagation(); approve(h.id); }}><CheckCircle size={12} />Approve</button>
                    <button className="btn btn-danger btn-sm" onClick={e => { e.stopPropagation(); reject(h.id); }}><XCircle size={12} />Reject</button>
                  </div>
                )}
                {h.status === 'active' && <span style={{ fontSize: 11, color: 'var(--success)', fontWeight: 600 }}>Revenue: ${h.revenue.toLocaleString()}</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Detail Panel */}
        {selected ? (
          <div className="card" style={{ position: 'sticky', top: 88 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Hospital Details</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-secondary btn-sm btn-icon"><Edit size={14} /></button>
                <button className="btn btn-danger btn-sm btn-icon"><Trash2 size={14} /></button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 20, padding: 20, background: '#F8FAFC', borderRadius: 12 }}>
              <div style={{ width: 60, height: 60, borderRadius: 16, background: '#EBF3FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 800, color: '#0066FF', marginBottom: 10 }}>{selected.logo}</div>
              <div style={{ fontWeight: 700, fontSize: 17, textAlign: 'center' }}>{selected.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{selected.location}</div>
              <span className={`badge ${selected.status === 'active' ? 'badge-success' : selected.status === 'pending' ? 'badge-warning' : 'badge-danger'} mt-2`}>
                {selected.status.charAt(0).toUpperCase() + selected.status.slice(1)}
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'Hospital Admin', value: selected.admin },
                { label: 'Phone', value: selected.phone, icon: Phone },
                { label: 'Email', value: selected.email, icon: Mail },
                { label: 'Joined', value: new Date(selected.joined).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) },
                { label: 'Subscription Plan', value: selected.plan },
                { label: 'Total Beds', value: selected.beds },
                { label: 'Doctors', value: selected.doctors },
                { label: 'Patients', value: selected.patients.toLocaleString() },
                { label: 'Monthly Revenue', value: `$${selected.revenue.toLocaleString()}` },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>{label}</span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{value}</span>
                </div>
              ))}
            </div>
            {selected.status === 'pending' && (
              <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                <button className="btn btn-success" style={{ flex: 1, justifyContent: 'center' }} onClick={() => approve(selected.id)}><CheckCircle size={15} />Approve</button>
                <button className="btn btn-danger" style={{ flex: 1, justifyContent: 'center' }} onClick={() => reject(selected.id)}><XCircle size={15} />Reject</button>
              </div>
            )}
          </div>
        ) : (
          <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 300, color: 'var(--text-muted)' }}>
            <Building2 size={40} strokeWidth={1} style={{ marginBottom: 12, opacity: 0.4 }} />
            <div style={{ fontSize: 14, fontWeight: 500 }}>Select a hospital</div>
            <div style={{ fontSize: 12, marginTop: 4 }}>Click any hospital to view details</div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
