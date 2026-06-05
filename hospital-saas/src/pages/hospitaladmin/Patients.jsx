import { useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import { Search, Plus, Filter, Eye, Edit, Trash2, X, Phone, Mail, Heart, AlertCircle, FileText, QrCode } from 'lucide-react';
import { patients as initialPatients } from '../../data/mockData';

const emptyForm = { name: '', age: '', gender: 'Male', blood: 'O+', phone: '', email: '', address: '', department: '', doctor: '', diagnosis: '', allergies: '', insurance: '' };

export default function PatientManagement() {
  const [patients, setPatients] = useState(initialPatients);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [activeTab, setActiveTab] = useState('overview');

  const filtered = patients.filter(p =>
    (filter === 'all' || p.status === filter) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase()))
  );

  const deletePatient = (id) => { setPatients(ps => ps.filter(p => p.id !== id)); if (selected?.id === id) setSelected(null); };

  const savePatient = () => {
    if (!form.name) return;
    const newP = { ...emptyForm, ...form, id: `P${String(patients.length + 1).padStart(3, '0')}`, status: 'active', admitted: new Date().toISOString().split('T')[0], avatar: form.name.split(' ').map(n => n[0]).join('').slice(0, 2), avatarBg: '#EBF3FF', avatarColor: '#0066FF', allergies: form.allergies ? form.allergies.split(',').map(s => s.trim()) : [], chronic: [], emergencyContact: { name: '', relation: '', phone: '' } };
    setPatients(ps => [newP, ...ps]);
    setShowModal(false);
    setForm(emptyForm);
  };

  return (
    <AppLayout title="Patient Management">
      <div className="page-header">
        <div>
          <div className="page-title">Patients</div>
          <div className="page-subtitle">{patients.length} registered patients</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-secondary btn-sm">Export</button>
          <button className="btn btn-primary" onClick={() => { setForm(emptyForm); setShowModal(true); }}><Plus size={15} />Add Patient</button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <div className="search-bar" style={{ flex: 1, minWidth: 200 }}>
          <Search size={14} color="var(--text-muted)" />
          <input placeholder="Search by name or ID..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {['all', 'active', 'critical', 'discharged'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`btn ${filter === f ? 'btn-primary' : 'btn-ghost'} btn-sm`} style={{ textTransform: 'capitalize' }}>
            {f.charAt(0).toUpperCase() + f.slice(1)} ({f === 'all' ? patients.length : patients.filter(p => p.status === f).length})
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 380px' : '1fr', gap: 20 }}>
        {/* Patient List */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr><th>Patient</th><th>Blood</th><th>Department</th><th>Doctor</th><th>Admitted</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p.id} style={{ cursor: 'pointer' }} onClick={() => setSelected(p)}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 36, height: 36, borderRadius: '50%', background: p.avatarBg, color: p.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{p.avatar}</div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</div>
                          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.id} • {p.age}y • {p.gender}</div>
                        </div>
                      </div>
                    </td>
                    <td><span style={{ background: '#FEE2E2', color: '#991B1B', padding: '2px 8px', borderRadius: 99, fontSize: 11, fontWeight: 700 }}>{p.blood}</span></td>
                    <td style={{ fontSize: 12 }}>{p.department}</td>
                    <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{p.doctor}</td>
                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.admitted}</td>
                    <td>
                      <span className={`badge ${p.status === 'active' ? 'badge-info' : p.status === 'critical' ? 'badge-danger' : 'badge-success'}`}>
                        {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 4 }} onClick={e => e.stopPropagation()}>
                        <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setSelected(p)}><Eye size={13} /></button>
                        <button className="btn btn-ghost btn-sm btn-icon" onClick={() => { setForm({ name: p.name, age: p.age, gender: p.gender, blood: p.blood, phone: p.phone, email: p.email, address: p.address, department: p.department, doctor: p.doctor, diagnosis: p.diagnosis, allergies: p.allergies?.join(', ') || '', insurance: p.insurance || '' }); setShowModal(true); }}><Edit size={13} /></button>
                        <button className="btn btn-danger btn-sm btn-icon" onClick={() => deletePatient(p.id)}><Trash2 size={13} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail Panel */}
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
                <div style={{ fontWeight: 700 }}>Patient Profile</div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setShowQR(true)} title="Show QR"><QrCode size={14} /></button>
                  <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setSelected(null)}><X size={14} /></button>
                </div>
              </div>
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: selected.avatarBg, color: selected.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700, margin: '0 auto 8px' }}>{selected.avatar}</div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{selected.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selected.id} • {selected.age} years • {selected.gender}</div>
                <span className={`badge mt-2 ${selected.status === 'active' ? 'badge-info' : selected.status === 'critical' ? 'badge-danger' : 'badge-success'}`}>{selected.status}</span>
              </div>

              <div className="tabs" style={{ marginBottom: 14 }}>
                {['overview', 'medical', 'contact'].map(t => (
                  <div key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)} style={{ textTransform: 'capitalize', fontSize: 12, padding: '8px 12px' }}>{t}</div>
                ))}
              </div>

              {activeTab === 'overview' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[['Blood Group', <span style={{ background: '#FEE2E2', color: '#991B1B', padding: '1px 8px', borderRadius: 99, fontSize: 11, fontWeight: 700 }}>{selected.blood}</span>], ['Department', selected.department], ['Doctor', selected.doctor], ['Admitted', selected.admitted], ['Insurance', selected.insurance || 'N/A'], ['Diagnosis', selected.diagnosis]].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                      <span style={{ color: 'var(--text-muted)', fontWeight: 500, fontSize: 12 }}>{k}</span>
                      <span style={{ fontWeight: 600 }}>{v}</span>
                    </div>
                  ))}
                </div>
              )}
              {activeTab === 'medical' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Allergies</div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {selected.allergies?.length ? selected.allergies.map(a => <span key={a} style={{ background: '#FEE2E2', color: '#991B1B', padding: '2px 9px', borderRadius: 99, fontSize: 11, fontWeight: 500 }}>{a}</span>) : <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>None recorded</span>}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Chronic Conditions</div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {selected.chronic?.length ? selected.chronic.map(c => <span key={c} style={{ background: '#FEF3C7', color: '#92400E', padding: '2px 9px', borderRadius: 99, fontSize: 11, fontWeight: 500 }}>{c}</span>) : <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>None recorded</span>}
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'contact' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[['Phone', selected.phone], ['Email', selected.email], ['Address', selected.address]].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                      <span style={{ color: 'var(--text-muted)', fontWeight: 500, fontSize: 12 }}>{k}</span>
                      <span style={{ fontWeight: 500, maxWidth: 180, textAlign: 'right' }}>{v}</span>
                    </div>
                  ))}
                  <div style={{ marginTop: 8, padding: 12, background: '#F0FDF4', borderRadius: 10, border: '1px solid #D1FAE5' }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: '#065F46', marginBottom: 6 }}>Emergency Contact</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{selected.emergencyContact?.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selected.emergencyContact?.relation} • {selected.emergencyContact?.phone}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Add Patient Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ fontWeight: 700, fontSize: 16 }}>Add New Patient</div>
              <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setShowModal(false)}><X size={16} /></button>
            </div>
            <div className="modal-body">
              <div className="grid-2" style={{ gap: 14 }}>
                {[['Full Name', 'name', 'text'], ['Age', 'age', 'number'], ['Phone', 'phone', 'text'], ['Email', 'email', 'email'], ['Address', 'address', 'text'], ['Department', 'department', 'text'], ['Doctor', 'doctor', 'text'], ['Diagnosis', 'diagnosis', 'text'], ['Insurance', 'insurance', 'text'], ['Allergies (comma-separated)', 'allergies', 'text']].map(([label, key, type]) => (
                  <div key={key} className="form-group">
                    <label className="form-label">{label}</label>
                    <input className="form-input" type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} placeholder={label} />
                  </div>
                ))}
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select className="form-select" value={form.gender} onChange={e => setForm(f => ({ ...f, gender: e.target.value }))}>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Blood Group</label>
                  <select className="form-select" value={form.blood} onChange={e => setForm(f => ({ ...f, blood: e.target.value }))}>
                    {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={savePatient}><Plus size={14} />Add Patient</button>
            </div>
          </div>
        </div>
      )}

      {/* QR Modal */}
      {showQR && selected && (
        <div className="modal-overlay" onClick={() => setShowQR(false)}>
          <div className="modal" style={{ maxWidth: 320 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ fontWeight: 700 }}>Patient QR Code</div>
              <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setShowQR(false)}><X size={16} /></button>
            </div>
            <div className="modal-body" style={{ textAlign: 'center' }}>
              <div style={{ width: 160, height: 160, margin: '0 auto 16px', background: '#F8FAFC', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px dashed var(--border)' }}>
                <div style={{ textAlign: 'center' }}>
                  <QrCode size={80} color="#0066FF" strokeWidth={1} />
                </div>
              </div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{selected.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>Patient ID: {selected.id}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>Scan to access patient records</div>
              <button className="btn btn-primary" style={{ marginTop: 14, width: '100%', justifyContent: 'center' }}>Download QR</button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
