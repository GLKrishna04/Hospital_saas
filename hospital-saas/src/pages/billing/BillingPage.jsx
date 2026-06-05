import { useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import { Search, Plus, Download, Eye, X, DollarSign, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { invoices } from '../../data/mockData';

export default function BillingPage() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = invoices.filter(inv =>
    (filter === 'all' || inv.status === filter) &&
    (inv.patient.toLowerCase().includes(search.toLowerCase()) || inv.id.toLowerCase().includes(search.toLowerCase()))
  );

  const totalRevenue = invoices.reduce((s, inv) => s + inv.paid, 0);
  const outstanding = invoices.reduce((s, inv) => s + (inv.amount - inv.paid), 0);
  const paid = invoices.filter(i => i.status === 'paid').length;

  return (
    <AppLayout title="Billing & Payments">
      <div className="page-header">
        <div>
          <div className="page-title">Billing</div>
          <div className="page-subtitle">Financial management</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-secondary btn-sm"><Download size={13} />Export</button>
          <button className="btn btn-primary"><Plus size={15} />New Invoice</button>
        </div>
      </div>

      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[
          { label: 'Total Collected', value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, color: '#10B981', bg: '#D1FAE5' },
          { label: 'Outstanding', value: `$${outstanding.toLocaleString()}`, icon: Clock, color: '#F59E0B', bg: '#FEF3C7' },
          { label: 'Paid Invoices', value: paid, icon: CheckCircle, color: '#0066FF', bg: '#EBF3FF' },
          { label: 'Total Invoices', value: invoices.length, icon: TrendingUp, color: '#8B5CF6', bg: '#EDE9FE' },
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

      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        <div className="search-bar" style={{ flex: 1 }}>
          <Search size={14} color="var(--text-muted)" />
          <input placeholder="Search invoice or patient..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {['all', 'paid', 'partial', 'unpaid'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`btn ${filter === f ? 'btn-primary' : 'btn-ghost'} btn-sm`} style={{ textTransform: 'capitalize' }}>
            {f.charAt(0).toUpperCase() + f.slice(1)} ({f === 'all' ? invoices.length : invoices.filter(i => i.status === f).length})
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 360px' : '1fr', gap: 20 }}>
        <div className="card" style={{ padding: 0 }}>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr><th>Invoice</th><th>Patient</th><th>Date</th><th>Total</th><th>Paid</th><th>Balance</th><th>Insurance</th><th>Status</th><th></th></tr>
              </thead>
              <tbody>
                {filtered.map(inv => (
                  <tr key={inv.id} style={{ cursor: 'pointer' }} onClick={() => setSelected(inv)}>
                    <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, background: '#F8FAFC', padding: '2px 8px', borderRadius: 6, fontWeight: 700 }}>{inv.id}</span></td>
                    <td style={{ fontWeight: 600, fontSize: 13 }}>{inv.patient}</td>
                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{inv.date}</td>
                    <td style={{ fontWeight: 700 }}>${inv.amount.toLocaleString()}</td>
                    <td style={{ fontWeight: 600, color: 'var(--success)' }}>${inv.paid.toLocaleString()}</td>
                    <td style={{ fontWeight: 600, color: inv.amount - inv.paid > 0 ? 'var(--danger)' : 'var(--text-muted)' }}>
                      ${(inv.amount - inv.paid).toLocaleString()}
                    </td>
                    <td style={{ fontSize: 12 }}>{inv.insurance}</td>
                    <td>
                      <span className={`badge ${inv.status === 'paid' ? 'badge-success' : inv.status === 'partial' ? 'badge-warning' : 'badge-danger'}`}>
                        {inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 4 }} onClick={e => e.stopPropagation()}>
                        <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setSelected(inv)}><Eye size={13} /></button>
                        <button className="btn btn-ghost btn-sm btn-icon"><Download size={13} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {selected && (
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <div style={{ fontWeight: 700 }}>{selected.id}</div>
              <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setSelected(null)}><X size={14} /></button>
            </div>
            <div style={{ padding: '14px', background: '#F8FAFC', borderRadius: 10, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Patient</span>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{selected.patient}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Date</span>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{selected.date}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Insurance</span>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{selected.insurance}</span>
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 }}>Line Items</div>
              {selected.items.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                  <div>
                    <div style={{ fontWeight: 500 }}>{item.desc}</div>
                    {item.qty > 1 && <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>×{item.qty} @ ${item.price}</div>}
                  </div>
                  <span style={{ fontWeight: 700 }}>${(item.qty * item.price).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div style={{ padding: '12px', background: '#F8FAFC', borderRadius: 10, marginBottom: 16 }}>
              {[['Subtotal', `$${selected.amount.toLocaleString()}`], ['Discount', `-$${selected.discount.toLocaleString()}`], ['Amount Paid', `$${selected.paid.toLocaleString()}`]].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                  <span style={{ color: 'var(--text-muted)' }}>{k}</span>
                  <span style={{ fontWeight: 600, color: k === 'Discount' ? 'var(--success)' : k === 'Amount Paid' ? 'var(--primary)' : '' }}>{v}</span>
                </div>
              ))}
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 8, marginTop: 4, display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 700, fontSize: 14 }}>Balance Due</span>
                <span style={{ fontWeight: 800, fontSize: 16, color: selected.amount - selected.paid > 0 ? 'var(--danger)' : 'var(--success)' }}>
                  ${(selected.amount - selected.paid).toLocaleString()}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}><Download size={13} />PDF</button>
              {selected.status !== 'paid' && (
                <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}><DollarSign size={13} />Collect Payment</button>
              )}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
