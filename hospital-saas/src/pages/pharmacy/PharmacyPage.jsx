// PHARMACY PAGE
import { useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import { Search, Plus, AlertTriangle, Package, X } from 'lucide-react';
import { medicines } from '../../data/mockData';

export function PharmacyPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [medList, setMedList] = useState(medicines);
  const [showModal, setShowModal] = useState(false);
  const [newMedicine, setNewMedicine] = useState({
    name: '', category: '', stock: '', minStock: '', price: '', expiry: '', supplier: '', status: 'in-stock', barcode: '', id: ''
  });

  const meds = medList.filter(m =>
    (filter === 'all' || m.status === filter) &&
    (m.name.toLowerCase().includes(search.toLowerCase()) || m.category.toLowerCase().includes(search.toLowerCase()))
  );
  const low = medList.filter(m => m.status === 'low-stock' || m.status === 'critical').length;

  const openAddMedicine = () => {
    setNewMedicine({ name: '', category: '', stock: '', minStock: '', price: '', expiry: '', supplier: '', status: 'in-stock', barcode: '', id: '' });
    setShowModal(true);
  };

  const saveMedicine = () => {
    if (!newMedicine.name || !newMedicine.category) return;
    setMedList(prev => [
      {
        ...newMedicine,
        id: newMedicine.id || `MED-${Date.now()}`,
        stock: Number(newMedicine.stock) || 0,
        minStock: Number(newMedicine.minStock) || 0,
        price: Number(newMedicine.price) || 0,
        barcode: newMedicine.barcode || `BC${Date.now()}`,
      },
      ...prev,
    ]);
    setShowModal(false);
  };

  return (
    <AppLayout title="Pharmacy">
      <div className="page-header">
        <div>
          <div className="page-title">Pharmacy Inventory</div>
          <div className="page-subtitle">{medList.length} medicines · {low} alerts</div>
        </div>
        <button className="btn btn-primary" onClick={openAddMedicine}><Plus size={15} /> Add Medicine</button>
      </div>

      {low > 0 && (
        <div style={{ background: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 'var(--radius-lg)', padding: '12px 16px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
          <AlertTriangle size={18} color="#F59E0B" />
          <span style={{ fontSize: 13, color: '#92400E', fontWeight: 500 }}>{low} medicines are low or critically low. Please reorder immediately.</span>
        </div>
      )}

      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        <div className="search-bar" style={{ flex: 1 }}>
          <Search size={14} color="var(--text-muted)" />
          <input placeholder="Search medicines..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {['all', 'in-stock', 'low-stock', 'critical'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`btn ${filter === f ? 'btn-primary' : 'btn-ghost'} btn-sm`} style={{ textTransform: 'capitalize' }}>
            {f.replace('-', ' ')}
          </button>
        ))}
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr><th>Medicine</th><th>Category</th><th>Stock</th><th>Min Stock</th><th>Price</th><th>Expiry</th><th>Supplier</th><th>Status</th></tr>
            </thead>
            <tbody>
              {meds.map(m => (
                <tr key={m.id}>
                  <td>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{m.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{m.barcode}</div>
                  </td>
                  <td><span className="badge badge-gray">{m.category}</span></td>
                  <td>
                    <div style={{ fontWeight: 700, color: m.status === 'critical' ? 'var(--danger)' : m.status === 'low-stock' ? 'var(--warning)' : 'var(--text-primary)' }}>
                      {m.stock.toLocaleString()}
                    </div>
                    <div className="progress-bar" style={{ marginTop: 4, width: 80 }}>
                      <div className="progress-fill" style={{ width: `${Math.min((m.stock / m.minStock) * 100, 100)}%`, background: m.status === 'critical' ? 'var(--danger)' : m.status === 'low-stock' ? 'var(--warning)' : 'var(--success)' }} />
                    </div>
                  </td>
                  <td style={{ fontSize: 12 }}>{m.minStock}</td>
                  <td style={{ fontWeight: 600 }}>${m.price.toFixed(2)}</td>
                  <td style={{ fontSize: 12, color: new Date(m.expiry) < new Date('2024-06-01') ? 'var(--danger)' : 'var(--text-muted)' }}>{m.expiry}</td>
                  <td style={{ fontSize: 12 }}>{m.supplier}</td>
                  <td>
                    <span className={`badge ${m.status === 'in-stock' ? 'badge-success' : m.status === 'low-stock' ? 'badge-warning' : 'badge-danger'}`}>
                      {m.status.replace('-', ' ')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <div className="font-semibold">Add Medicine</div>
                <div className="text-sm text-muted">Add new stock details to pharmacy inventory.</div>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 16 }}>
              {[
                { label: 'Medicine Name', key: 'name' },
                { label: 'Category', key: 'category' },
                { label: 'Stock', key: 'stock', type: 'number' },
                { label: 'Min Stock', key: 'minStock', type: 'number' },
                { label: 'Price', key: 'price', type: 'number' },
                { label: 'Expiry', key: 'expiry', type: 'date' },
                { label: 'Supplier', key: 'supplier' },
                { label: 'Status', key: 'status', type: 'select', options: ['in-stock', 'low-stock', 'critical'] },
              ].map(field => (
                <label key={field.key} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{field.label}</span>
                  {field.type === 'select' ? (
                    <select value={newMedicine[field.key]} onChange={e => setNewMedicine(prev => ({ ...prev, [field.key]: e.target.value }))} style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid var(--border)' }}>
                      {field.options.map(option => <option key={option} value={option}>{option.replace('-', ' ')}</option>)}
                    </select>
                  ) : (
                    <input
                      type={field.type || 'text'}
                      value={newMedicine[field.key]}
                      onChange={e => setNewMedicine(prev => ({ ...prev, [field.key]: e.target.value }))}
                      style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid var(--border)' }}
                    />
                  )}
                </label>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
              <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={saveMedicine}>Save Medicine</button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
