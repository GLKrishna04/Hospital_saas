import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  HOSPITAL_ADMIN: 'hospital_admin',
  DOCTOR: 'doctor',
  NURSE: 'nurse',
  PATIENT: 'patient',
  PHARMACIST: 'pharmacist',
  LAB_TECH: 'lab_tech',
  RECEPTIONIST: 'receptionist',
  HR: 'hr',
};

export const DEMO_USERS = [
  { id: 1, name: 'Alex Morgan', email: 'superadmin@medcore.com', password: 'admin123', role: ROLES.SUPER_ADMIN, avatar: 'AM', avatarBg: '#6B21A8', avatarColor: '#EDE9FE' },
  { id: 2, name: 'Dr. Sarah Johnson', email: 'admin@cityhospital.com', password: 'admin123', role: ROLES.HOSPITAL_ADMIN, hospital: 'City General Hospital', avatar: 'SJ', avatarBg: '#0066FF', avatarColor: '#EBF3FF' },
  { id: 3, name: 'Dr. James Wilson', email: 'doctor@cityhospital.com', password: 'admin123', role: ROLES.DOCTOR, hospital: 'City General Hospital', department: 'Cardiology', avatar: 'JW', avatarBg: '#10B981', avatarColor: '#D1FAE5' },
  { id: 4, name: 'Nurse Emily Chen', email: 'nurse@cityhospital.com', password: 'admin123', role: ROLES.NURSE, hospital: 'City General Hospital', department: 'ICU', avatar: 'EC', avatarBg: '#F59E0B', avatarColor: '#FEF3C7' },
  { id: 5, name: 'John Smith', email: 'patient@medcore.com', password: 'admin123', role: ROLES.PATIENT, hospital: 'City General Hospital', avatar: 'JS', avatarBg: '#EF4444', avatarColor: '#FEE2E2' },
  { id: 6, name: 'Raj Pharma', email: 'pharma@cityhospital.com', password: 'admin123', role: ROLES.PHARMACIST, hospital: 'City General Hospital', avatar: 'RP', avatarBg: '#06B6D4', avatarColor: '#CFFAFE' },
  { id: 7, name: 'Lab Tech Mike', email: 'lab@cityhospital.com', password: 'admin123', role: ROLES.LAB_TECH, hospital: 'City General Hospital', avatar: 'LM', avatarBg: '#8B5CF6', avatarColor: '#EDE9FE' },
  { id: 8, name: 'Reception Sharon', email: 'receptionist@cityhospital.com', password: 'admin123', role: ROLES.RECEPTIONIST, hospital: 'City General Hospital', avatar: 'RS', avatarBg: '#EC4899', avatarColor: '#FCE7F3' },
  { id: 9, name: 'HR Manager Lisa', email: 'hr@cityhospital.com', password: 'admin123', role: ROLES.HR, hospital: 'City General Hospital', avatar: 'LM', avatarBg: '#14B8A6', avatarColor: '#CCFBF1' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('medcore_user');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const login = (email, password) => {
    setLoading(true);
    setError('');
    setTimeout(() => {
      const found = DEMO_USERS.find(u => u.email === email && u.password === password);
      if (found) {
        const { password: _, ...safeUser } = found;
        setUser(safeUser);
        try { localStorage.setItem('medcore_user', JSON.stringify(safeUser)); } catch (e) {}
        setLoading(false);
        return true;
      } else {
        setError('Invalid email or password');
        setLoading(false);
        return false;
      }
    }, 800);
  };

  const logout = () => setUser(null);
  // ensure we clear storage on logout
  const _logout = () => {
    try { localStorage.removeItem('medcore_user'); } catch (e) {}
    setUser(null);
  };

  const switchRole = (role) => {
    const demo = DEMO_USERS.find(u => u.role === role);
    if (demo) {
      const { password: _, ...safeUser } = demo;
      setUser(safeUser);
      try { localStorage.setItem('medcore_user', JSON.stringify(safeUser)); } catch (e) {}
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout: _logout, loading, error, setError, switchRole, DEMO_USERS }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
