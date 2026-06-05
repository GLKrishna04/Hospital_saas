import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import { patients, appointments } from '../../data/mockData';
import { Calendar, Users, ClipboardList, Bell } from 'lucide-react';

const sections = [
  { path: '/receptionist', label: 'Dashboard' },
  { path: '/receptionist/appointments', label: 'Appointments' },
  { path: '/receptionist/patients', label: 'Patient Desk' },
  { path: '/receptionist/checkin', label: 'Check-in' },
  { path: '/receptionist/notifications', label: 'Notifications' },
];

export default function ReceptionistDashboard() {
  const location = useLocation();
  const currentPath = location.pathname;
  const activeSection = useMemo(() => sections.find(s => s.path === currentPath) || sections[0], [currentPath]);

  const todayAppointments = appointments.filter(a => a.date === '2024-01-25');
  const waitingPatients = patients.filter(p => p.status === 'active').length;

  return (
    <AppLayout title={`Reception - ${activeSection.label}`}>
      <div className="page-header">
        <div>
          <div className="page-title">Reception Desk</div>
          <div className="page-subtitle">Manage patient arrivals, appointment flow, and front-desk tasks.</div>
        </div>
      </div>

      {activeSection.path === '/receptionist' && (
        <>
          <div className="stats-grid" style={{ marginBottom: 20 }}>
            {[
              { label: 'Today Appointments', value: todayAppointments.length, icon: Calendar, color: '#0066FF', bg: '#EBF3FF' },
              { label: 'Waiting Patients', value: waitingPatients, icon: Users, color: '#10B981', bg: '#D1FAE5' },
              { label: 'Check-ins', value: 8, icon: ClipboardList, color: '#F59E0B', bg: '#FEF3C7' },
              { label: 'Alerts', value: 2, icon: Bell, color: '#EF4444', bg: '#FEE2E2' },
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

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div><div className="font-semibold">Upcoming check-ins</div><div className="text-sm text-muted">Today at the front desk</div></div>
              <button className="btn btn-secondary btn-sm">View schedule</button>
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              {todayAppointments.slice(0, 5).map(appt => (
                <div key={appt.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 14, background: '#F8FAFC' }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{appt.patient}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{appt.time} · {appt.department}</div>
                  </div>
                  <span className={`badge ${appt.status === 'confirmed' ? 'badge-success' : 'badge-warning'}`}>{appt.status}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeSection.path === '/receptionist/appointments' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div><div className="font-semibold">Today&apos;s Appointments</div><div className="text-sm text-muted">Keep the front desk schedule in sync</div></div>
            <button className="btn btn-primary btn-sm">New Appointment</button>
          </div>
          <div className="table-wrapper">
            <table className="table">
              <thead><tr><th>Patient</th><th>Doctor</th><th>Time</th><th>Department</th><th>Status</th></tr></thead>
              <tbody>
                {todayAppointments.map(appt => (
                  <tr key={appt.id}> 
                    <td>{appt.patient}</td>
                    <td>{appt.doctor}</td>
                    <td>{appt.time}</td>
                    <td>{appt.department}</td>
                    <td><span className={`badge ${appt.status === 'confirmed' ? 'badge-success' : 'badge-warning'}`}>{appt.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSection.path === '/receptionist/patients' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div><div className="font-semibold">Patient Desk</div><div className="text-sm text-muted">Quick access to patient records and check-ins</div></div>
            <button className="btn btn-primary btn-sm">Add Patient</button>
          </div>
          <div className="table-wrapper">
            <table className="table">
              <thead><tr><th>Patient</th><th>Status</th><th>Hospital</th><th>Department</th></tr></thead>
              <tbody>
                {patients.slice(0, 5).map(patient => (
                  <tr key={patient.id}>
                    <td>{patient.name}</td>
                    <td><span className={`badge ${patient.status === 'active' ? 'badge-info' : patient.status === 'critical' ? 'badge-danger' : 'badge-success'}`}>{patient.status}</span></td>
                    <td>{patient.hospital}</td>
                    <td>{patient.department || 'General'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSection.path === '/receptionist/checkin' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div><div className="font-semibold">Check-in Queue</div><div className="text-sm text-muted">Process arrivals quickly</div></div>
            <button className="btn btn-primary btn-sm">Start Check-in</button>
          </div>
          <div style={{ display: 'grid', gap: 12 }}>
            {todayAppointments.map(appt => (
              <div key={appt.id} style={{ padding: 14, borderRadius: 14, background: '#F8FAFC', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{appt.patient}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{appt.time} · {appt.department}</div>
                </div>
                <button className="btn btn-secondary btn-sm">Check in</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSection.path === '/receptionist/notifications' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div><div className="font-semibold">Notifications</div><div className="text-sm text-muted">Latest reception alerts</div></div>
            <button className="btn btn-secondary btn-sm">Mark all read</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { id: 1, title: 'Patient check-in delayed', detail: 'Room 4 needs preparation.' },
              { id: 2, title: 'New appointment added', detail: 'John Doe at 2:30 PM.' },
              { id: 3, title: 'Supply alert', detail: 'Front desk forms running low.' },
            ].map(note => (
              <div key={note.id} style={{ padding: 14, borderRadius: 14, background: '#F8FAFC' }}>
                <div style={{ fontWeight: 600 }}>{note.title}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{note.detail}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </AppLayout>
  );
}
