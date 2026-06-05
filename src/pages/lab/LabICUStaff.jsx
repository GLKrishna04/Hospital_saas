// LAB PAGE
import { useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import { Search, Plus, Download, AlertTriangle, Activity, FlaskConical, Clock, CheckCircle, BarChart3 } from 'lucide-react';
import { labTests } from '../../data/mockData';
import { icuBeds } from '../../data/mockData';
import { staff } from '../../data/mockData';

export function LabDashboard() {
  const totalTests = labTests.length;
  const pending = labTests.filter(t => t.status === 'pending').length;
  const processing = labTests.filter(t => t.status === 'processing').length;
  const completed = labTests.filter(t => t.status === 'completed').length;
  const urgent = labTests.filter(t => t.priority === 'urgent').length;
  const categories = Array.from(new Set(labTests.map(t => t.category))).length;

  return (
    <AppLayout title="Lab Dashboard">
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[
          { label: 'Total Tests', value: totalTests, color: '#0066FF', bg: '#EBF3FF', icon: FlaskConical },
          { label: 'Pending', value: pending, color: '#F59E0B', bg: '#FEF3C7', icon: Clock },
          { label: 'In Progress', value: processing, color: '#8B5CF6', bg: '#EDE9FE', icon: Activity },
          { label: 'Completed', value: completed, color: '#10B981', bg: '#D1FAE5', icon: CheckCircle },
          { label: 'Urgent', value: urgent, color: '#EF4444', bg: '#FEE2E2', icon: AlertTriangle },
          { label: 'Categories', value: categories, color: '#06B6D4', bg: '#CFFAFE', icon: BarChart3 },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="stat-card" style={{ padding: 20, borderRadius: 18, background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: stat.color }}>{stat.label}</div>
                <div style={{ width: 32, height: 32, borderRadius: 12, background: stat.bg, display: 'grid', placeItems: 'center' }}>
                  <Icon size={16} color={stat.color} />
                </div>
              </div>
              <div style={{ fontSize: 28, fontWeight: 700 }}>{stat.value}</div>
            </div>
          );
        })}
      </div>
      <div style={{ display: 'grid', gap: 20 }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div><div className="font-semibold">Recent Lab Orders</div><div className="text-sm text-muted">Top 5 latest orders</div></div>
          </div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr><th>Test</th><th>Patient</th><th>Doctor</th><th>Status</th><th>Priority</th></tr>
              </thead>
              <tbody>
                {labTests.slice(0, 5).map(test => (
                  <tr key={test.id}>
                    <td>{test.test}</td>
                    <td>{test.patient}</td>
                    <td>{test.doctor}</td>
                    <td><span className={`badge ${test.status === 'completed' ? 'badge-success' : test.status === 'processing' ? 'badge-info' : 'badge-warning'}`}>{test.status}</span></td>
                    <td><span className={`badge ${test.priority === 'urgent' ? 'badge-danger' : 'badge-gray'}`}>{test.priority}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div><div className="font-semibold">Lab Summary</div><div className="text-sm text-muted">Quick view of lab workload</div></div>
          </div>
          <div style={{ display: 'grid', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Open test requests</div>
              <div style={{ fontWeight: 700 }}>{pending + processing}</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Completed reports</div>
              <div style={{ fontWeight: 700 }}>{completed}</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Urgent follow ups</div>
              <div style={{ fontWeight: 700 }}>{urgent}</div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

export function LabPage() {
  const location = useLocation();
  const currentPath = location.pathname;
  const isQueue = currentPath === '/lab/queue';
  const isReports = currentPath === '/lab/reports';
  const isCategories = currentPath === '/lab/categories';

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [categorySearch, setCategorySearch] = useState('');
  const [categoryData, setCategoryData] = useState(() => {
    const categories = Array.from(new Set(labTests.map(t => t.category)));
    return categories.map(category => ({
      category,
      count: labTests.filter(t => t.category === category).length,
      sampleTests: labTests.filter(t => t.category === category).slice(0, 2).map(t => t.test).join(', ') || 'N/A',
    }));
  });
  const filtered = labTests.filter(t =>
    (filter === 'all' || t.status === filter) &&
    (t.patient.toLowerCase().includes(search.toLowerCase()) || t.test.toLowerCase().includes(search.toLowerCase()))
  );
  const uploadInput = useRef(null);
  const [selectedReport, setSelectedReport] = useState(null);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  const reportTests = labTests.filter(t => t.reportReady || t.status === 'completed');
  const filteredCategories = categoryData.filter(c => c.category.toLowerCase().includes(categorySearch.toLowerCase()));
  const statusColor = { completed: 'badge-success', processing: 'badge-info', pending: 'badge-gray', urgent: 'badge-danger', scheduled: 'badge-warning' };
  const handleUploadClick = () => uploadInput.current?.click();
  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) setSelectedReport(file.name);
  };
  const handleAddCategoryClick = () => {
    setShowCategoryForm(true);
    setNewCategory('');
  };
  const handleAddCategorySubmit = () => {
    if (!newCategory.trim()) return;
    const normalized = newCategory.trim();
    if (categoryData.some(c => c.category.toLowerCase() === normalized.toLowerCase())) {
      setNewCategory('');
      setShowCategoryForm(false);
      return;
    }
    setCategoryData(prev => [...prev, { category: normalized, count: 0, sampleTests: 'N/A' }]);
    setNewCategory('');
    setShowCategoryForm(false);
  };

  const sectionTitle = isQueue ? 'Test Queue' : isReports ? 'Upload Reports' : isCategories ? 'Test Categories' : 'Laboratory';
  const sectionSubtitle = isQueue
    ? `${labTests.length} tests total`
    : isReports
      ? `${reportTests.length} reports available`
      : isCategories
        ? `${categorySummary.length} categories`
        : `${labTests.length} tests total`;

  return (
    <AppLayout title={sectionTitle}>
      <div className="page-header">
        <div><div className="page-title">{sectionTitle}</div><div className="page-subtitle">{sectionSubtitle}</div></div>
        <button className="btn btn-primary" onClick={isReports ? handleUploadClick : isCategories ? handleAddCategoryClick : undefined}><Plus size={15} />{isReports ? 'Upload Report' : isCategories ? 'Add Category' : 'Book Test'}</button>
        <input type="file" ref={uploadInput} onChange={handleFileChange} style={{ display: 'none' }} accept="application/pdf,image/*" />
      </div>
      {isReports && selectedReport && (
        <div style={{ marginBottom: 16, padding: '12px 16px', borderRadius: 12, background: '#ECFDF5', border: '1px solid #D1FAE9', color: '#0F766E' }}>
          Selected report: <strong>{selectedReport}</strong>
        </div>
      )}
      {isCategories && showCategoryForm && (
        <div style={{ marginBottom: 16, padding: '18px', borderRadius: 18, background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginBottom: 12 }}>
            <input
              value={newCategory}
              onChange={e => setNewCategory(e.target.value)}
              placeholder="New category name"
              style={{ flex: 1, minWidth: 220, padding: '12px 14px', borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-input)' }}
            />
            <button className="btn btn-primary btn-sm" onClick={handleAddCategorySubmit}>Save Category</button>
            <button className="btn btn-ghost btn-sm" onClick={() => setShowCategoryForm(false)}>Cancel</button>
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>New category will appear in the categories table after saving.</div>
        </div>
      )}

      {isQueue && (
        <>
          <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
            <div className="search-bar" style={{ flex: 1 }}>
              <Search size={14} color="var(--text-muted)" />
              <input placeholder="Search tests or patients..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            {['all', 'pending', 'processing', 'completed', 'urgent'].map(f => (
              <button key={f} onClick={() => setFilter(f)} className={`btn ${filter === f ? 'btn-primary' : 'btn-ghost'} btn-sm`} style={{ textTransform: 'capitalize' }}>{f}</button>
            ))}
          </div>
          <div className="card" style={{ padding: 0 }}>
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th>Test ID</th><th>Patient</th><th>Test</th><th>Category</th><th>Doctor</th><th>Priority</th><th>Ordered</th><th>Price</th><th>Status</th><th></th></tr></thead>
                <tbody>
                  {filtered.map(t => (
                    <tr key={t.id}>
                      <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, background: '#F8FAFC', padding: '2px 8px', borderRadius: 6, fontWeight: 700 }}>{t.id}</span></td>
                      <td style={{ fontWeight: 600, fontSize: 13 }}>{t.patient}</td>
                      <td style={{ fontSize: 13 }}>{t.test}</td>
                      <td><span className="badge badge-gray">{t.category}</span></td>
                      <td style={{ fontSize: 12 }}>{t.doctor}</td>
                      <td><span className={`badge ${t.priority === 'urgent' ? 'badge-danger' : 'badge-gray'}`}>{t.priority}</span></td>
                      <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.ordered}</td>
                      <td style={{ fontWeight: 600 }}>${t.price}</td>
                      <td><span className={`badge ${statusColor[t.status] || 'badge-gray'}`}>{t.status}</span></td>
                      <td>{t.reportReady && <button className="btn btn-ghost btn-sm btn-icon"><Download size={13} /></button>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {isReports && (
        <>
          <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
            <div className="search-bar" style={{ flex: 1, minWidth: 260 }}>
              <Search size={14} color="var(--text-muted)" />
              <input placeholder="Search reports or patients..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {['all', 'completed', 'processing', 'pending', 'urgent'].map(f => (
                <button key={f} onClick={() => setFilter(f)} className={`btn ${filter === f ? 'btn-primary' : 'btn-ghost'} btn-sm`} style={{ textTransform: 'capitalize' }}>{f}</button>
              ))}
            </div>
          </div>
          <div className="card" style={{ padding: 0 }}>
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th>Report ID</th><th>Patient</th><th>Test</th><th>Result</th><th>Technician</th><th>Download</th></tr></thead>
                <tbody>
                  {reportTests
                    .filter(t => t.patient.toLowerCase().includes(search.toLowerCase()) || t.test.toLowerCase().includes(search.toLowerCase()))
                    .map(test => (
                      <tr key={test.id}>
                        <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, background: '#F8FAFC', padding: '2px 8px', borderRadius: 6, fontWeight: 700 }}>{test.id}</span></td>
                        <td style={{ fontWeight: 600, fontSize: 13 }}>{test.patient}</td>
                        <td>{test.test}</td>
                        <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{test.result || 'Pending'}</td>
                        <td>{test.technician || 'Unassigned'}</td>
                        <td>{test.reportReady ? <button className="btn btn-ghost btn-sm btn-icon"><Download size={13} /></button> : <span className="badge badge-gray">Pending</span>}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {isCategories && (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 20, alignItems: 'center' }}>
            <div className="search-bar" style={{ flex: 1, minWidth: 240 }}>
              <Search size={14} color="var(--text-muted)" />
              <input placeholder="Search categories..." value={categorySearch} onChange={e => setCategorySearch(e.target.value)} />
            </div>
            <button className="btn btn-secondary btn-sm" onClick={handleAddCategoryClick}><Plus size={14} /> New Category</button>
          </div>

          {showCategoryForm && (
            <div style={{ marginBottom: 20, padding: 18, borderRadius: 18, background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div style={{ display: 'grid', gap: 12 }}>
                <div style={{ display: 'grid', gap: 6 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>Category Name</label>
                  <input
                    value={newCategory}
                    onChange={e => setNewCategory(e.target.value)}
                    placeholder="Enter a new category"
                    style={{ padding: '12px 14px', borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-input)' }}
                  />
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button className="btn btn-primary btn-sm" onClick={handleAddCategorySubmit}>Save Category</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setShowCategoryForm(false)}>Cancel</button>
                </div>
              </div>
            </div>
          )}

          <div className="card" style={{ padding: 0 }}>
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th>Category</th><th>Test Count</th><th>Sample Tests</th></tr></thead>
                <tbody>
                  {filteredCategories.length > 0 ? filteredCategories.map(item => (
                    <tr key={item.category}>
                      <td>{item.category}</td>
                      <td>{item.count}</td>
                      <td>{item.sampleTests}</td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={3} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '18px 0' }}>No categories found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </AppLayout>
  );
}

export function LabCategoriesPage() {
  const [categorySearch, setCategorySearch] = useState('');
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  const [newCategoryCount, setNewCategoryCount] = useState('');
  const [newSampleTests, setNewSampleTests] = useState('');
  const [categories, setCategories] = useState(() => {
    const unique = Array.from(new Set(labTests.map(t => t.category)));
    return unique.map(category => ({
      category,
      count: labTests.filter(t => t.category === category).length,
      sampleTests: labTests.filter(t => t.category === category).slice(0, 2).map(t => t.test).join(', ') || 'N/A',
    }));
  });

  const filteredCategories = categories.filter(c => c.category.toLowerCase().includes(categorySearch.toLowerCase()));
  const handleAddCategoryClick = () => {
    setShowCategoryForm(true);
    setNewCategory('');
  };
  const handleAddCategorySubmit = () => {
    const trimmed = newCategory.trim();
    if (!trimmed || categories.some(c => c.category.toLowerCase() === trimmed.toLowerCase())) return;
    setCategories(prev => [...prev, {
      category: trimmed,
      count: Number(newCategoryCount) || 0,
      sampleTests: newSampleTests.trim() || 'N/A',
    }]);
    setNewCategory('');
    setNewCategoryCount('');
    setNewSampleTests('');
    setShowCategoryForm(false);
  };

  return (
    <AppLayout title="Test Categories">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 20, alignItems: 'center' }}>
        <div className="search-bar" style={{ flex: 1, minWidth: 240 }}>
          <Search size={14} color="var(--text-muted)" />
          <input placeholder="Search categories..." value={categorySearch} onChange={e => setCategorySearch(e.target.value)} />
        </div>
        <button className="btn btn-primary" onClick={handleAddCategoryClick}><Plus size={14} /> Add Category</button>
      </div>

      {showCategoryForm && (
        <div style={{ marginBottom: 20, padding: 18, borderRadius: 18, background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          <div style={{ display: 'grid', gap: 12 }}>
            <div style={{ display: 'grid', gap: 6 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', display: 'block' }}>Category Name</label>
              <input
                value={newCategory}
                onChange={e => setNewCategory(e.target.value)}
                placeholder="New category name"
                style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-input)' }}
              />
            </div>
            <div style={{ display: 'grid', gap: 6 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', display: 'block' }}>Test Count</label>
              <input
                type="number"
                min="0"
                value={newCategoryCount}
                onChange={e => setNewCategoryCount(e.target.value)}
                placeholder="Number of tests"
                style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-input)' }}
              />
            </div>
            <div style={{ display: 'grid', gap: 6 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', display: 'block' }}>Sample Tests</label>
              <input
                value={newSampleTests}
                onChange={e => setNewSampleTests(e.target.value)}
                placeholder="Example: CBC, Lipid Panel"
                style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-input)' }}
              />
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-sm" onClick={handleAddCategorySubmit}>Save Category</button>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowCategoryForm(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrapper">
          <table className="table">
            <thead><tr><th>Category</th><th>Test Count</th><th>Sample Tests</th></tr></thead>
            <tbody>
              {filteredCategories.length > 0 ? filteredCategories.map(item => (
                <tr key={item.category}>
                  <td>{item.category}</td>
                  <td>{item.count}</td>
                  <td>{item.sampleTests}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={3} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '18px 0' }}>No categories found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}

export function ICUPage() {
  const occupied = icuBeds.filter(b => b.status === 'occupied').length;
  const available = icuBeds.filter(b => b.status === 'available').length;
  const conditionColor = { stable: '#10B981', critical: '#EF4444', 'very-critical': '#7F1D1D' };

  return (
    <AppLayout title="ICU Monitor">
      <div className="page-header">
        <div><div className="page-title">ICU Monitoring</div><div className="page-subtitle">Live bed status</div></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <span className="badge badge-success">{available} Available</span>
          <span className="badge badge-danger">{occupied} Occupied</span>
        </div>
      </div>

      {icuBeds.some(b => b.condition === 'very-critical') && (
        <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 'var(--radius-lg)', padding: '12px 16px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
          <AlertTriangle size={18} color="#EF4444" />
          <span style={{ fontSize: 13, color: '#991B1B', fontWeight: 600 }}>CRITICAL ALERT: Patient in ICU-02 requires immediate attention!</span>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {icuBeds.map(bed => (
          <div key={bed.id} className="card card-sm" style={{ borderLeft: `4px solid ${bed.status === 'occupied' ? (conditionColor[bed.condition] || '#0066FF') : bed.status === 'available' ? '#10B981' : '#E5E7EB'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{bed.id}</div>
              <span className={`badge ${bed.status === 'occupied' ? (bed.condition === 'stable' ? 'badge-info' : bed.condition === 'critical' ? 'badge-warning' : 'badge-danger') : bed.status === 'available' ? 'badge-success' : 'badge-gray'}`}>
                {bed.status === 'occupied' ? bed.condition : bed.status}
              </span>
            </div>
            {bed.patient ? (
              <>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{bed.patient}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>Since: {bed.since} · Nurse: {bed.nurse}</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {[
                    { label: 'SpO2', value: `${bed.oxygen}%`, alert: bed.oxygen < 95 },
                    { label: 'Heart Rate', value: `${bed.heartRate} bpm`, alert: bed.heartRate > 100 },
                    { label: 'BP', value: bed.bp, alert: false },
                    { label: 'Temp', value: `${bed.temp}°C`, alert: bed.temp > 38 },
                  ].map(({ label, value, alert }) => (
                    <div key={label} style={{ background: alert ? '#FEF2F2' : '#F8FAFC', borderRadius: 8, padding: '8px 10px', textAlign: 'center' }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: alert ? '#EF4444' : 'var(--text-primary)' }}>{value}</div>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{label}</div>
                    </div>
                  ))}
                </div>
                {bed.ventilator && <div style={{ marginTop: 8, padding: '4px 10px', background: '#FEF2F2', borderRadius: 6, fontSize: 11, color: '#EF4444', fontWeight: 600, textAlign: 'center' }}>⚠ ON VENTILATOR</div>}
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--text-muted)' }}>
                <Activity size={28} strokeWidth={1} style={{ margin: '0 auto 8px', opacity: 0.4 }} />
                <div style={{ fontSize: 12 }}>{bed.status === 'cleaning' ? 'Being cleaned' : bed.status === 'maintenance' ? 'Under maintenance' : 'Bed available'}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </AppLayout>
  );
}

export function StaffPage() {
  const [search, setSearch] = useState('');
  const filtered = staff.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.role.toLowerCase().includes(search.toLowerCase()));

  return (
    <AppLayout title="Staff & HR">
      <div className="page-header">
        <div><div className="page-title">Staff & HR</div><div className="page-subtitle">{staff.length} employees</div></div>
        <button className="btn btn-primary"><Plus size={15} />Add Staff</button>
      </div>

      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[
          { label: 'Total Staff', value: staff.length },
          { label: 'Active', value: staff.filter(s => s.status === 'active').length },
          { label: 'On Leave', value: staff.filter(s => s.status === 'on-leave').length },
          { label: 'Avg Attendance', value: `${Math.round(staff.reduce((a, s) => a + s.attendance, 0) / staff.length)}%` },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 16 }}>
        <div className="search-bar">
          <Search size={14} color="var(--text-muted)" />
          <input placeholder="Search staff..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrapper">
          <table className="table">
            <thead><tr><th>Employee</th><th>Role</th><th>Department</th><th>Salary</th><th>Attendance</th><th>Leaves</th><th>Status</th></tr></thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 34, height: 34, borderRadius: '50%', background: s.avatarBg, color: s.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>{s.avatar}</div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{s.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Joined {s.joined}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: 13 }}>{s.role}</td>
                  <td><span className="badge badge-gray">{s.department}</span></td>
                  <td style={{ fontWeight: 700 }}>${s.salary.toLocaleString()}/yr</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 60 }}>
                        <div className="progress-fill" style={{ width: `${s.attendance}%`, background: s.attendance >= 95 ? 'var(--success)' : s.attendance >= 90 ? 'var(--warning)' : 'var(--danger)' }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{s.attendance}%</span>
                    </div>
                  </td>
                  <td style={{ fontWeight: 600, color: s.leaves > 5 ? 'var(--danger)' : 'var(--text-primary)' }}>{s.leaves} days</td>
                  <td><span className={`badge ${s.status === 'active' ? 'badge-success' : 'badge-warning'}`}>{s.status === 'on-leave' ? 'On Leave' : 'Active'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
