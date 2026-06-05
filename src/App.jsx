import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth, ROLES } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import OtpVerification from './pages/auth/OtpVerification';
import MFAAuth from './pages/auth/MFAAuth';
// Public pages removed — routes now redirect to /login

// Super Admin
import SuperAdminDashboard from './pages/superadmin/Dashboard';
import HospitalManagement from './pages/superadmin/HospitalManagement';
import SaaSAnalytics from './pages/superadmin/Analytics';

// Hospital Admin
import AdminDashboard from './pages/hospitaladmin/Dashboard';
import PatientManagement from './pages/hospitaladmin/Patients';
import { AppointmentsPage } from './pages/hospitaladmin/Appointments';
import DoctorsPage from './pages/hospitaladmin/Doctors';

// Billing, Pharmacy, Lab, ICU, Staff
import BillingPage from './pages/billing/BillingPage';
import PharmacyDashboard from './pages/pharmacy/PharmacyDashboard';
import { PharmacyPage } from './pages/pharmacy/PharmacyPage';
import PharmacyOrdersPage from './pages/pharmacy/PharmacyOrdersPage';
import { LabDashboard, LabPage, LabCategoriesPage, ICUPage, StaffPage } from './pages/lab/LabICUStaff';
import ReceptionistDashboard from './pages/reception/ReceptionistDashboard';
import HRDashboard from './pages/hr/HRDashboard';

// Doctor, Patient, Nurse, More
import { DoctorDashboard, PatientDashboard, NotificationsPage, InventoryPage, DepartmentsPage, SettingsPage } from './pages/doctor/DoctorAndMore';
import { NurseDashboard, SubscriptionsPage, PrescriptionsPage } from './pages/nurse/NurseAndMore';
import ProfilePage from './pages/profile/Profile';

const roleHome = {
  [ROLES.SUPER_ADMIN]: '/super-admin',
  [ROLES.HOSPITAL_ADMIN]: '/admin',
  [ROLES.DOCTOR]: '/doctor',
  [ROLES.NURSE]: '/nurse',
  [ROLES.PATIENT]: '/patient',
  [ROLES.PHARMACIST]: '/pharmacy',
  [ROLES.LAB_TECH]: '/lab',
  [ROLES.RECEPTIONIST]: '/receptionist',
  [ROLES.HR]: '/hr',
};

function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to={roleHome[user.role] || '/login'} replace />;
  return children;
}

function RoleRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={roleHome[user.role] || '/login'} replace />;
}

function AppRoutes() {
  const SA = [ROLES.SUPER_ADMIN];
  const HA = [ROLES.HOSPITAL_ADMIN];
  const DOC = [ROLES.DOCTOR];
  const NURSE = [ROLES.NURSE];
  const PAT = [ROLES.PATIENT];
  const PHARMA = [ROLES.PHARMACIST];
  const LAB = [ROLES.LAB_TECH];
  const REC = [ROLES.RECEPTIONIST];
  const HR = [ROLES.HR];
  const ALL = Object.values(ROLES);

  return (
    <Routes>
      {/* Public routes removed: redirect root to login for now */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/dashboard" element={<RoleRedirect />} />
      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/otp-verification" element={<OtpVerification />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/mfa" element={<MFAAuth />} />

      {/* Super Admin */}
      <Route path="/super-admin" element={<ProtectedRoute allowedRoles={SA}><SuperAdminDashboard /></ProtectedRoute>} />
      <Route path="/super-admin/hospitals" element={<ProtectedRoute allowedRoles={SA}><HospitalManagement /></ProtectedRoute>} />
      <Route path="/super-admin/approvals" element={<ProtectedRoute allowedRoles={SA}><HospitalManagement /></ProtectedRoute>} />
      <Route path="/super-admin/analytics" element={<ProtectedRoute allowedRoles={SA}><SaaSAnalytics /></ProtectedRoute>} />
      <Route path="/super-admin/subscriptions" element={<ProtectedRoute allowedRoles={SA}><SubscriptionsPage /></ProtectedRoute>} />
      <Route path="/super-admin/revenue" element={<ProtectedRoute allowedRoles={SA}><SaaSAnalytics /></ProtectedRoute>} />
      <Route path="/super-admin/notifications" element={<ProtectedRoute allowedRoles={SA}><NotificationsPage /></ProtectedRoute>} />
      <Route path="/super-admin/whitelabel" element={<ProtectedRoute allowedRoles={SA}><SettingsPage /></ProtectedRoute>} />
      <Route path="/super-admin/settings" element={<ProtectedRoute allowedRoles={SA}><SettingsPage /></ProtectedRoute>} />

      {/* Hospital Admin */}
      <Route path="/admin" element={<ProtectedRoute allowedRoles={HA}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/patients" element={<ProtectedRoute allowedRoles={HA}><PatientManagement /></ProtectedRoute>} />
      <Route path="/admin/doctors" element={<ProtectedRoute allowedRoles={HA}><DoctorsPage /></ProtectedRoute>} />
      <Route path="/admin/appointments" element={<ProtectedRoute allowedRoles={HA}><AppointmentsPage /></ProtectedRoute>} />
      <Route path="/admin/billing" element={<ProtectedRoute allowedRoles={HA}><BillingPage /></ProtectedRoute>} />
      <Route path="/admin/pharmacy" element={<ProtectedRoute allowedRoles={HA}><PharmacyPage /></ProtectedRoute>} />
      <Route path="/admin/lab" element={<ProtectedRoute allowedRoles={HA}><LabPage /></ProtectedRoute>} />
      <Route path="/admin/radiology" element={<ProtectedRoute allowedRoles={HA}><LabPage /></ProtectedRoute>} />
      <Route path="/admin/icu" element={<ProtectedRoute allowedRoles={HA}><ICUPage /></ProtectedRoute>} />
      <Route path="/admin/emergency" element={<ProtectedRoute allowedRoles={HA}><ICUPage /></ProtectedRoute>} />
      <Route path="/admin/staff" element={<ProtectedRoute allowedRoles={HA}><StaffPage /></ProtectedRoute>} />
      <Route path="/admin/inventory" element={<ProtectedRoute allowedRoles={HA}><InventoryPage /></ProtectedRoute>} />
      <Route path="/admin/departments" element={<ProtectedRoute allowedRoles={HA}><DepartmentsPage /></ProtectedRoute>} />
      <Route path="/admin/notifications" element={<ProtectedRoute allowedRoles={HA}><NotificationsPage /></ProtectedRoute>} />
      <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={HA}><SaaSAnalytics /></ProtectedRoute>} />
      <Route path="/admin/analytics" element={<ProtectedRoute allowedRoles={HA}><SaaSAnalytics /></ProtectedRoute>} />
      <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={HA}><SettingsPage /></ProtectedRoute>} />

      {/* Doctor */}
      <Route path="/doctor" element={<ProtectedRoute allowedRoles={DOC}><DoctorDashboard /></ProtectedRoute>} />
      <Route path="/doctor/patients" element={<ProtectedRoute allowedRoles={DOC}><PatientManagement /></ProtectedRoute>} />
      <Route path="/doctor/appointments" element={<ProtectedRoute allowedRoles={DOC}><AppointmentsPage /></ProtectedRoute>} />
      <Route path="/doctor/schedule" element={<ProtectedRoute allowedRoles={DOC}><AppointmentsPage /></ProtectedRoute>} />
      <Route path="/doctor/prescriptions" element={<ProtectedRoute allowedRoles={DOC}><PrescriptionsPage /></ProtectedRoute>} />
      <Route path="/doctor/consultations" element={<ProtectedRoute allowedRoles={DOC}><AppointmentsPage /></ProtectedRoute>} />
      <Route path="/doctor/lab" element={<ProtectedRoute allowedRoles={DOC}><LabPage /></ProtectedRoute>} />
      <Route path="/doctor/analytics" element={<ProtectedRoute allowedRoles={DOC}><SaaSAnalytics /></ProtectedRoute>} />
      <Route path="/doctor/notifications" element={<ProtectedRoute allowedRoles={DOC}><NotificationsPage /></ProtectedRoute>} />

      {/* Nurse */}
      <Route path="/nurse" element={<ProtectedRoute allowedRoles={NURSE}><NurseDashboard /></ProtectedRoute>} />
      <Route path="/nurse/patients" element={<ProtectedRoute allowedRoles={NURSE}><PatientManagement /></ProtectedRoute>} />
      <Route path="/nurse/icu" element={<ProtectedRoute allowedRoles={NURSE}><ICUPage /></ProtectedRoute>} />
      <Route path="/nurse/vitals" element={<ProtectedRoute allowedRoles={NURSE}><ICUPage /></ProtectedRoute>} />
      <Route path="/nurse/medications" element={<ProtectedRoute allowedRoles={NURSE}><PharmacyPage /></ProtectedRoute>} />
      <Route path="/nurse/notifications" element={<ProtectedRoute allowedRoles={NURSE}><NotificationsPage /></ProtectedRoute>} />

      {/* Patient */}
      <Route path="/patient" element={<ProtectedRoute allowedRoles={PAT}><PatientDashboard /></ProtectedRoute>} />
      <Route path="/patient/appointments" element={<ProtectedRoute allowedRoles={PAT}><AppointmentsPage /></ProtectedRoute>} />
      <Route path="/patient/book" element={<ProtectedRoute allowedRoles={PAT}><DoctorsPage /></ProtectedRoute>} />
      <Route path="/patient/history" element={<ProtectedRoute allowedRoles={PAT}><PatientManagement /></ProtectedRoute>} />
      <Route path="/patient/prescriptions" element={<ProtectedRoute allowedRoles={PAT}><PrescriptionsPage /></ProtectedRoute>} />
      <Route path="/patient/reports" element={<ProtectedRoute allowedRoles={PAT}><LabPage /></ProtectedRoute>} />
      <Route path="/patient/billing" element={<ProtectedRoute allowedRoles={PAT}><BillingPage /></ProtectedRoute>} />
      <Route path="/patient/notifications" element={<ProtectedRoute allowedRoles={PAT}><NotificationsPage /></ProtectedRoute>} />

      {/* Pharmacy */}
      <Route path="/pharmacy" element={<ProtectedRoute allowedRoles={PHARMA}><PharmacyDashboard /></ProtectedRoute>} />
      <Route path="/pharmacy/inventory" element={<ProtectedRoute allowedRoles={PHARMA}><PharmacyPage /></ProtectedRoute>} />
      <Route path="/pharmacy/dispense" element={<ProtectedRoute allowedRoles={PHARMA}><PrescriptionsPage /></ProtectedRoute>} />
      <Route path="/pharmacy/orders" element={<ProtectedRoute allowedRoles={PHARMA}><PharmacyOrdersPage /></ProtectedRoute>} />
      <Route path="/pharmacy/sales" element={<ProtectedRoute allowedRoles={PHARMA}><SaaSAnalytics /></ProtectedRoute>} />
      <Route path="/pharmacy/alerts" element={<ProtectedRoute allowedRoles={PHARMA}><NotificationsPage /></ProtectedRoute>} />

      {/* Lab */}
      <Route path="/lab" element={<ProtectedRoute allowedRoles={LAB}><LabDashboard /></ProtectedRoute>} />
      <Route path="/lab/queue" element={<ProtectedRoute allowedRoles={LAB}><LabPage /></ProtectedRoute>} />
      <Route path="/lab/reports" element={<ProtectedRoute allowedRoles={LAB}><LabPage /></ProtectedRoute>} />
      <Route path="/lab/categories" element={<ProtectedRoute allowedRoles={LAB}><LabCategoriesPage /></ProtectedRoute>} />
      <Route path="/lab/analytics" element={<ProtectedRoute allowedRoles={LAB}><SaaSAnalytics /></ProtectedRoute>} />

      {/* Receptionist */}
      <Route path="/receptionist" element={<ProtectedRoute allowedRoles={REC}><ReceptionistDashboard /></ProtectedRoute>} />
      <Route path="/receptionist/appointments" element={<ProtectedRoute allowedRoles={REC}><ReceptionistDashboard /></ProtectedRoute>} />
      <Route path="/receptionist/patients" element={<ProtectedRoute allowedRoles={REC}><ReceptionistDashboard /></ProtectedRoute>} />
      <Route path="/receptionist/checkin" element={<ProtectedRoute allowedRoles={REC}><ReceptionistDashboard /></ProtectedRoute>} />
      <Route path="/receptionist/notifications" element={<ProtectedRoute allowedRoles={REC}><ReceptionistDashboard /></ProtectedRoute>} />

      {/* HR */}
      <Route path="/hr" element={<ProtectedRoute allowedRoles={HR}><HRDashboard /></ProtectedRoute>} />
      <Route path="/hr/employees" element={<ProtectedRoute allowedRoles={HR}><HRDashboard /></ProtectedRoute>} />
      <Route path="/hr/payroll" element={<ProtectedRoute allowedRoles={HR}><HRDashboard /></ProtectedRoute>} />
      <Route path="/hr/attendance" element={<ProtectedRoute allowedRoles={HR}><HRDashboard /></ProtectedRoute>} />
      <Route path="/hr/notifications" element={<ProtectedRoute allowedRoles={HR}><HRDashboard /></ProtectedRoute>} />

      <Route path="/profile" element={<ProtectedRoute allowedRoles={ALL}><ProfilePage /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute allowedRoles={ALL}><SettingsPage /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
