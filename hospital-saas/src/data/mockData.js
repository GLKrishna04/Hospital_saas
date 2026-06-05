// ========== HOSPITALS ==========
export const hospitals = [
  { id: 1, name: 'City General Hospital', location: 'New York, NY', beds: 450, status: 'active', doctors: 87, patients: 1240, plan: 'Enterprise', joined: '2023-01-15', revenue: 284000, admin: 'Dr. Sarah Johnson', phone: '+1-212-555-0101', email: 'admin@cityhospital.com', logo: 'CG' },
  { id: 2, name: 'Sunrise Medical Center', location: 'Los Angeles, CA', beds: 320, status: 'active', doctors: 65, patients: 980, plan: 'Professional', joined: '2023-03-22', revenue: 196000, admin: 'Dr. Robert Kim', phone: '+1-310-555-0202', email: 'admin@sunrise.com', logo: 'SM' },
  { id: 3, name: 'Green Valley Clinic', location: 'Chicago, IL', beds: 150, status: 'pending', doctors: 28, patients: 340, plan: 'Starter', joined: '2024-01-08', revenue: 42000, admin: 'Dr. Priya Patel', phone: '+1-312-555-0303', email: 'admin@greenvalley.com', logo: 'GV' },
  { id: 4, name: 'Harbor View Hospital', location: 'Seattle, WA', beds: 280, status: 'active', doctors: 54, patients: 720, plan: 'Professional', joined: '2023-07-11', revenue: 158000, admin: 'Dr. Lisa Chen', phone: '+1-206-555-0404', email: 'admin@harborview.com', logo: 'HV' },
  { id: 5, name: 'Northside Health', location: 'Boston, MA', beds: 200, status: 'active', doctors: 41, patients: 560, plan: 'Professional', joined: '2023-09-05', revenue: 112000, admin: 'Dr. Tom Baker', phone: '+1-617-555-0505', email: 'admin@northside.com', logo: 'NH' },
  { id: 6, name: 'Westend Medical', location: 'Houston, TX', beds: 380, status: 'rejected', doctors: 0, patients: 0, plan: 'Enterprise', joined: '2024-02-14', revenue: 0, admin: 'Dr. Mark Davis', phone: '+1-713-555-0606', email: 'admin@westend.com', logo: 'WM' },
];

// ========== PATIENTS ==========
export const patients = [
  { id: 'P001', name: 'John Smith', age: 45, gender: 'Male', blood: 'O+', phone: '+1-555-0101', email: 'john.smith@email.com', address: '123 Main St, New York', status: 'active', doctor: 'Dr. James Wilson', department: 'Cardiology', admitted: '2024-01-15', discharge: null, diagnosis: 'Hypertension', allergies: ['Penicillin', 'Aspirin'], chronic: ['Diabetes Type 2', 'Hypertension'], insurance: 'Blue Cross Blue Shield', emergencyContact: { name: 'Mary Smith', relation: 'Spouse', phone: '+1-555-0102' }, avatar: 'JS', avatarBg: '#EF4444', avatarColor: '#FEE2E2' },
  { id: 'P002', name: 'Emily Johnson', age: 32, gender: 'Female', blood: 'A-', phone: '+1-555-0103', email: 'emily.j@email.com', address: '456 Oak Ave, Brooklyn', status: 'active', doctor: 'Dr. Sarah Lee', department: 'Gynecology', admitted: '2024-01-18', discharge: null, diagnosis: 'Prenatal Care', allergies: [], chronic: [], insurance: 'Aetna', emergencyContact: { name: 'Tom Johnson', relation: 'Husband', phone: '+1-555-0104' }, avatar: 'EJ', avatarBg: '#10B981', avatarColor: '#D1FAE5' },
  { id: 'P003', name: 'Robert Chen', age: 67, gender: 'Male', blood: 'B+', phone: '+1-555-0105', email: 'robert.c@email.com', address: '789 Pine Rd, Queens', status: 'discharged', doctor: 'Dr. James Wilson', department: 'Cardiology', admitted: '2024-01-10', discharge: '2024-01-20', diagnosis: 'Coronary Artery Disease', allergies: ['Sulfa'], chronic: ['Heart Disease', 'Hypertension', 'Diabetes'], insurance: 'Medicare', emergencyContact: { name: 'Linda Chen', relation: 'Wife', phone: '+1-555-0106' }, avatar: 'RC', avatarBg: '#6B21A8', avatarColor: '#EDE9FE' },
  { id: 'P004', name: 'Maria Garcia', age: 28, gender: 'Female', blood: 'AB+', phone: '+1-555-0107', email: 'maria.g@email.com', address: '321 Elm St, Bronx', status: 'active', doctor: 'Dr. Patel', department: 'Orthopedics', admitted: '2024-01-22', discharge: null, diagnosis: 'Fracture - Left Femur', allergies: ['Latex'], chronic: [], insurance: 'United Health', emergencyContact: { name: 'Carlos Garcia', relation: 'Father', phone: '+1-555-0108' }, avatar: 'MG', avatarBg: '#F59E0B', avatarColor: '#FEF3C7' },
  { id: 'P005', name: 'David Williams', age: 55, gender: 'Male', blood: 'O-', phone: '+1-555-0109', email: 'david.w@email.com', address: '654 Maple Dr, Manhattan', status: 'critical', doctor: 'Dr. James Wilson', department: 'ICU', admitted: '2024-01-23', discharge: null, diagnosis: 'Myocardial Infarction', allergies: ['Morphine'], chronic: ['Heart Disease'], insurance: 'Cigna', emergencyContact: { name: 'Susan Williams', relation: 'Spouse', phone: '+1-555-0110' }, avatar: 'DW', avatarBg: '#EF4444', avatarColor: '#FEE2E2' },
  { id: 'P006', name: 'Lisa Anderson', age: 41, gender: 'Female', blood: 'A+', phone: '+1-555-0111', email: 'lisa.a@email.com', address: '987 Cedar Ln, Staten Island', status: 'active', doctor: 'Dr. Thomas', department: 'Neurology', admitted: '2024-01-20', discharge: null, diagnosis: 'Migraine - Chronic', allergies: [], chronic: ['Migraine'], insurance: 'Humana', emergencyContact: { name: 'Mark Anderson', relation: 'Husband', phone: '+1-555-0112' }, avatar: 'LA', avatarBg: '#06B6D4', avatarColor: '#CFFAFE' },
  { id: 'P007', name: 'James Brown', age: 73, gender: 'Male', blood: 'B-', phone: '+1-555-0113', email: 'james.b@email.com', address: '147 Birch St, Harlem', status: 'active', doctor: 'Dr. Kumar', department: 'General Medicine', admitted: '2024-01-19', discharge: null, diagnosis: 'Pneumonia', allergies: ['Codeine'], chronic: ['COPD', 'Diabetes'], insurance: 'Medicare', emergencyContact: { name: 'Patricia Brown', relation: 'Daughter', phone: '+1-555-0114' }, avatar: 'JB', avatarBg: '#8B5CF6', avatarColor: '#EDE9FE' },
  { id: 'P008', name: 'Jennifer Taylor', age: 36, gender: 'Female', blood: 'O+', phone: '+1-555-0115', email: 'jen.t@email.com', address: '258 Willow Way, Jersey City', status: 'discharged', doctor: 'Dr. Sarah Lee', department: 'Surgery', admitted: '2024-01-12', discharge: '2024-01-19', diagnosis: 'Appendectomy', allergies: [], chronic: [], insurance: 'Blue Cross', emergencyContact: { name: 'Kevin Taylor', relation: 'Husband', phone: '+1-555-0116' }, avatar: 'JT', avatarBg: '#10B981', avatarColor: '#D1FAE5' },
];

// ========== DOCTORS ==========
export const doctors = [
  { id: 'D001', name: 'Dr. James Wilson', specialty: 'Cardiology', department: 'Cardiology', experience: 15, status: 'online', patients: 24, rating: 4.9, phone: '+1-555-1001', email: 'james.wilson@hospital.com', schedule: 'Mon-Fri 9AM-5PM', avatar: 'JW', avatarBg: '#10B981', avatarColor: '#D1FAE5', fee: 250, qualifications: ['MD - Johns Hopkins', 'FACC', 'Interventional Cardiology Fellowship'], surgeries: 342, consultations: 1890 },
  { id: 'D002', name: 'Dr. Sarah Lee', specialty: 'Gynecology', department: 'Gynecology', experience: 12, status: 'online', patients: 18, rating: 4.8, phone: '+1-555-1002', email: 'sarah.lee@hospital.com', schedule: 'Mon-Wed-Fri 10AM-6PM', avatar: 'SL', avatarBg: '#F59E0B', avatarColor: '#FEF3C7', fee: 200, qualifications: ['MD - Harvard', 'OB-GYN Specialist'], surgeries: 210, consultations: 1450 },
  { id: 'D003', name: 'Dr. Raj Patel', specialty: 'Orthopedics', department: 'Orthopedics', experience: 18, status: 'busy', patients: 31, rating: 4.7, phone: '+1-555-1003', email: 'raj.patel@hospital.com', schedule: 'Tue-Thu-Sat 8AM-4PM', avatar: 'RP', avatarBg: '#6B21A8', avatarColor: '#EDE9FE', fee: 220, qualifications: ['MD - Stanford', 'Orthopedic Surgery Fellowship'], surgeries: 567, consultations: 2100 },
  { id: 'D004', name: 'Dr. Emily Thomas', specialty: 'Neurology', department: 'Neurology', experience: 10, status: 'offline', patients: 15, rating: 4.9, phone: '+1-555-1004', email: 'emily.thomas@hospital.com', schedule: 'Mon-Thu 11AM-7PM', avatar: 'ET', avatarBg: '#0066FF', avatarColor: '#EBF3FF', fee: 280, qualifications: ['MD - Yale', 'Neurology Board Certified'], surgeries: 98, consultations: 1200 },
  { id: 'D005', name: 'Dr. Arun Kumar', specialty: 'General Medicine', department: 'General Medicine', experience: 8, status: 'online', patients: 42, rating: 4.6, phone: '+1-555-1005', email: 'arun.kumar@hospital.com', schedule: 'Mon-Fri 8AM-4PM', avatar: 'AK', avatarBg: '#EF4444', avatarColor: '#FEE2E2', fee: 150, qualifications: ['MBBS', 'MD - Internal Medicine'], surgeries: 0, consultations: 3200 },
  { id: 'D006', name: 'Dr. Lisa Park', specialty: 'Pediatrics', department: 'Pediatrics', experience: 9, status: 'online', patients: 28, rating: 4.8, phone: '+1-555-1006', email: 'lisa.park@hospital.com', schedule: 'Mon-Fri 9AM-5PM', avatar: 'LP', avatarBg: '#06B6D4', avatarColor: '#CFFAFE', fee: 180, qualifications: ['MD - Columbia', 'Pediatric Board Certified'], surgeries: 45, consultations: 2800 },
];

// ========== APPOINTMENTS ==========
export const appointments = [
  { id: 'A001', patient: 'John Smith', patientId: 'P001', doctor: 'Dr. James Wilson', doctorId: 'D001', department: 'Cardiology', date: '2024-01-25', time: '09:00 AM', status: 'confirmed', type: 'follow-up', token: 'T001', notes: 'Regular heart checkup', fee: 250 },
  { id: 'A002', patient: 'Emily Johnson', patientId: 'P002', doctor: 'Dr. Sarah Lee', doctorId: 'D002', department: 'Gynecology', date: '2024-01-25', time: '10:30 AM', status: 'waiting', type: 'consultation', token: 'T002', notes: 'Prenatal 2nd trimester', fee: 200 },
  { id: 'A003', patient: 'Maria Garcia', patientId: 'P004', doctor: 'Dr. Raj Patel', doctorId: 'D003', department: 'Orthopedics', date: '2024-01-25', time: '11:00 AM', status: 'in-progress', type: 'follow-up', token: 'T003', notes: 'Post-surgery checkup', fee: 220 },
  { id: 'A004', patient: 'Lisa Anderson', patientId: 'P006', doctor: 'Dr. Emily Thomas', doctorId: 'D004', department: 'Neurology', date: '2024-01-25', time: '02:00 PM', status: 'confirmed', type: 'new', token: 'T004', notes: 'Migraine assessment', fee: 280 },
  { id: 'A005', patient: 'James Brown', patientId: 'P007', doctor: 'Dr. Arun Kumar', doctorId: 'D005', department: 'General', date: '2024-01-25', time: '03:30 PM', status: 'cancelled', type: 'consultation', token: 'T005', notes: 'Routine checkup', fee: 150 },
  { id: 'A006', patient: 'Robert Chen', patientId: 'P003', doctor: 'Dr. James Wilson', doctorId: 'D001', department: 'Cardiology', date: '2024-01-26', time: '09:30 AM', status: 'confirmed', type: 'follow-up', token: 'T006', notes: 'Post-discharge monitoring', fee: 250 },
  { id: 'A007', patient: 'Jennifer Taylor', patientId: 'P008', doctor: 'Dr. Sarah Lee', doctorId: 'D002', department: 'Surgery', date: '2024-01-26', time: '11:00 AM', status: 'confirmed', type: 'follow-up', token: 'T007', notes: 'Post-appendectomy', fee: 200 },
  { id: 'A008', patient: 'David Williams', patientId: 'P005', doctor: 'Dr. James Wilson', doctorId: 'D001', department: 'ICU', date: '2024-01-24', time: '08:00 AM', status: 'emergency', type: 'emergency', token: 'E001', notes: 'Emergency cardiac intervention', fee: 500 },
];

// ========== BILLING ==========
export const invoices = [
  { id: 'INV001', patient: 'John Smith', patientId: 'P001', date: '2024-01-25', amount: 2450, paid: 2450, status: 'paid', items: [{ desc: 'Consultation', qty: 1, price: 250 }, { desc: 'ECG Test', qty: 1, price: 800 }, { desc: 'Room Charges (3 days)', qty: 3, price: 450 }, { desc: 'Medicines', qty: 1, price: 250 }], insurance: 'Blue Cross', discount: 300 },
  { id: 'INV002', patient: 'Emily Johnson', patientId: 'P002', date: '2024-01-24', amount: 1800, paid: 900, status: 'partial', items: [{ desc: 'Prenatal Consultation', qty: 2, price: 200 }, { desc: 'Ultrasound', qty: 1, price: 600 }, { desc: 'Lab Tests', qty: 1, price: 800 }], insurance: 'Aetna', discount: 0 },
  { id: 'INV003', patient: 'Robert Chen', patientId: 'P003', date: '2024-01-20', amount: 15600, paid: 15600, status: 'paid', items: [{ desc: 'ICU Charges (5 days)', qty: 5, price: 1800 }, { desc: 'Cardiac Procedure', qty: 1, price: 4500 }, { desc: 'Medicines', qty: 1, price: 900 }, { desc: 'Surgery Team', qty: 1, price: 2000 }], insurance: 'Medicare', discount: 1200 },
  { id: 'INV004', patient: 'Maria Garcia', patientId: 'P004', date: '2024-01-22', amount: 8900, paid: 0, status: 'unpaid', items: [{ desc: 'Surgery', qty: 1, price: 6000 }, { desc: 'Anesthesia', qty: 1, price: 1200 }, { desc: 'Room (2 days)', qty: 2, price: 450 }, { desc: 'Implants', qty: 1, price: 800 }], insurance: 'United Health', discount: 0 },
  { id: 'INV005', patient: 'David Williams', patientId: 'P005', date: '2024-01-23', amount: 32000, paid: 32000, status: 'paid', items: [{ desc: 'Emergency Admission', qty: 1, price: 2000 }, { desc: 'ICU (7 days)', qty: 7, price: 2000 }, { desc: 'Cardiac Surgery', qty: 1, price: 12000 }, { desc: 'Medicines', qty: 1, price: 2000 }, { desc: 'ICU Equipment', qty: 1, price: 2000 }], insurance: 'Cigna', discount: 0 },
];

// ========== MEDICINES / PHARMACY ==========
export const medicines = [
  { id: 'M001', name: 'Metformin 500mg', category: 'Antidiabetic', stock: 1240, minStock: 200, price: 0.45, expiry: '2025-06-30', supplier: 'PharmaCorp', barcode: '8901234567890', status: 'in-stock', sold: 3450 },
  { id: 'M002', name: 'Atorvastatin 20mg', category: 'Cardiovascular', stock: 89, minStock: 150, price: 1.20, expiry: '2024-08-15', supplier: 'MedSupply Inc', barcode: '8901234567891', status: 'low-stock', sold: 2100 },
  { id: 'M003', name: 'Amoxicillin 250mg', category: 'Antibiotics', stock: 560, minStock: 100, price: 0.85, expiry: '2025-03-20', supplier: 'GenMeds', barcode: '8901234567892', status: 'in-stock', sold: 1890 },
  { id: 'M004', name: 'Omeprazole 20mg', category: 'Gastrointestinal', stock: 12, minStock: 100, price: 0.65, expiry: '2024-04-10', supplier: 'PharmaCorp', barcode: '8901234567893', status: 'critical', sold: 4200 },
  { id: 'M005', name: 'Lisinopril 10mg', category: 'Cardiovascular', stock: 780, minStock: 200, price: 0.55, expiry: '2025-09-30', supplier: 'MedSupply Inc', barcode: '8901234567894', status: 'in-stock', sold: 2780 },
  { id: 'M006', name: 'Aspirin 100mg', category: 'Analgesic', stock: 2100, minStock: 500, price: 0.15, expiry: '2026-01-15', supplier: 'GenMeds', barcode: '8901234567895', status: 'in-stock', sold: 8900 },
  { id: 'M007', name: 'Insulin Glargine', category: 'Antidiabetic', stock: 45, minStock: 80, price: 28.50, expiry: '2024-07-20', supplier: 'BioMed', barcode: '8901234567896', status: 'low-stock', sold: 890 },
  { id: 'M008', name: 'Paracetamol 500mg', category: 'Analgesic', stock: 3200, minStock: 500, price: 0.12, expiry: '2026-03-30', supplier: 'GenMeds', barcode: '8901234567897', status: 'in-stock', sold: 12400 },
];

// ========== LAB TESTS ==========
export const labTests = [
  { id: 'L001', patient: 'John Smith', patientId: 'P001', test: 'Complete Blood Count', category: 'Hematology', status: 'completed', ordered: '2024-01-24', collected: '2024-01-24', result: '2024-01-25', priority: 'normal', doctor: 'Dr. James Wilson', price: 85, technician: 'Lab Tech Mike', reportReady: true },
  { id: 'L002', patient: 'Emily Johnson', patientId: 'P002', test: 'HbA1c', category: 'Biochemistry', status: 'processing', ordered: '2024-01-25', collected: '2024-01-25', result: null, priority: 'normal', doctor: 'Dr. Sarah Lee', price: 120, technician: 'Lab Tech Mike', reportReady: false },
  { id: 'L003', patient: 'David Williams', patientId: 'P005', test: 'Troponin I', category: 'Cardiac', status: 'urgent', ordered: '2024-01-23', collected: '2024-01-23', result: '2024-01-23', priority: 'urgent', doctor: 'Dr. James Wilson', price: 210, technician: 'Lab Tech Mike', reportReady: true },
  { id: 'L004', patient: 'James Brown', patientId: 'P007', test: 'Chest X-Ray Analysis', category: 'Microbiology', status: 'pending', ordered: '2024-01-25', collected: null, result: null, priority: 'normal', doctor: 'Dr. Arun Kumar', price: 150, technician: null, reportReady: false },
  { id: 'L005', patient: 'Lisa Anderson', patientId: 'P006', test: 'MRI Brain', category: 'Radiology', status: 'completed', ordered: '2024-01-22', collected: '2024-01-22', result: '2024-01-24', priority: 'normal', doctor: 'Dr. Emily Thomas', price: 1200, technician: 'Lab Tech Mike', reportReady: true },
  { id: 'L006', patient: 'Maria Garcia', patientId: 'P004', test: 'Bone Density Scan', category: 'Radiology', status: 'scheduled', ordered: '2024-01-25', collected: null, result: null, priority: 'normal', doctor: 'Dr. Raj Patel', price: 450, technician: null, reportReady: false },
];

// ========== ICU BEDS ==========
export const icuBeds = [
  { id: 'ICU-01', patient: 'David Williams', patientId: 'P005', status: 'occupied', oxygen: 98, heartRate: 82, bp: '135/88', temp: 37.2, ventilator: false, since: '2024-01-23', condition: 'critical', nurse: 'Nurse Emily Chen' },
  { id: 'ICU-02', patient: 'Anonymous', patientId: null, status: 'occupied', oxygen: 95, heartRate: 110, bp: '160/100', temp: 38.5, ventilator: true, since: '2024-01-24', condition: 'very-critical', nurse: 'Nurse Raj' },
  { id: 'ICU-03', patient: null, patientId: null, status: 'available', oxygen: null, heartRate: null, bp: null, temp: null, ventilator: false, since: null, condition: null, nurse: null },
  { id: 'ICU-04', patient: null, patientId: null, status: 'cleaning', oxygen: null, heartRate: null, bp: null, temp: null, ventilator: false, since: null, condition: null, nurse: null },
  { id: 'ICU-05', patient: 'Sarah Kim', patientId: 'P009', status: 'occupied', oxygen: 99, heartRate: 72, bp: '120/80', temp: 37.0, ventilator: false, since: '2024-01-22', condition: 'stable', nurse: 'Nurse Emily Chen' },
  { id: 'ICU-06', patient: null, patientId: null, status: 'available', oxygen: null, heartRate: null, bp: null, temp: null, ventilator: false, since: null, condition: null, nurse: null },
  { id: 'ICU-07', patient: 'Mike Torres', patientId: 'P010', status: 'occupied', oxygen: 91, heartRate: 95, bp: '145/95', temp: 38.9, ventilator: true, since: '2024-01-24', condition: 'critical', nurse: 'Nurse Raj' },
  { id: 'ICU-08', patient: null, patientId: null, status: 'maintenance', oxygen: null, heartRate: null, bp: null, temp: null, ventilator: false, since: null, condition: null, nurse: null },
];

// ========== STAFF ==========
export const staff = [
  { id: 'S001', name: 'Nurse Emily Chen', role: 'Head Nurse', department: 'ICU', salary: 72000, status: 'active', joined: '2021-03-15', attendance: 96, leaves: 2, phone: '+1-555-2001', email: 'emily.chen@hospital.com', avatar: 'EC', avatarBg: '#F59E0B', avatarColor: '#FEF3C7' },
  { id: 'S002', name: 'Nurse Raj Kumar', role: 'Staff Nurse', department: 'Cardiology', salary: 58000, status: 'active', joined: '2022-07-01', attendance: 98, leaves: 1, phone: '+1-555-2002', email: 'raj.k@hospital.com', avatar: 'RK', avatarBg: '#10B981', avatarColor: '#D1FAE5' },
  { id: 'S003', name: 'Mike Chen', role: 'Lab Technician', department: 'Laboratory', salary: 52000, status: 'active', joined: '2020-11-20', attendance: 94, leaves: 4, phone: '+1-555-2003', email: 'mike.chen@hospital.com', avatar: 'MC', avatarBg: '#8B5CF6', avatarColor: '#EDE9FE' },
  { id: 'S004', name: 'Susan Park', role: 'Receptionist', department: 'Administration', salary: 42000, status: 'active', joined: '2023-02-14', attendance: 97, leaves: 1, phone: '+1-555-2004', email: 'susan.p@hospital.com', avatar: 'SP', avatarBg: '#06B6D4', avatarColor: '#CFFAFE' },
  { id: 'S005', name: 'Tom Bradley', role: 'Pharmacist', department: 'Pharmacy', salary: 68000, status: 'on-leave', joined: '2019-08-10', attendance: 91, leaves: 8, phone: '+1-555-2005', email: 'tom.b@hospital.com', avatar: 'TB', avatarBg: '#EF4444', avatarColor: '#FEE2E2' },
];

// ========== ANALYTICS DATA ==========
export const revenueData = [
  { month: 'Jul', revenue: 185000, expenses: 142000 },
  { month: 'Aug', revenue: 198000, expenses: 151000 },
  { month: 'Sep', revenue: 212000, expenses: 158000 },
  { month: 'Oct', revenue: 225000, expenses: 165000 },
  { month: 'Nov', revenue: 241000, expenses: 172000 },
  { month: 'Dec', revenue: 259000, expenses: 178000 },
  { month: 'Jan', revenue: 284000, expenses: 192000 },
];

export const patientsByDept = [
  { dept: 'Cardiology', count: 245, color: '#EF4444' },
  { dept: 'Orthopedics', count: 189, color: '#F59E0B' },
  { dept: 'Neurology', count: 142, color: '#8B5CF6' },
  { dept: 'Gynecology', count: 198, color: '#EC4899' },
  { dept: 'Pediatrics', count: 267, color: '#06B6D4' },
  { dept: 'General', count: 199, color: '#10B981' },
];

export const appointmentTrend = [
  { day: 'Mon', appointments: 45 },
  { day: 'Tue', appointments: 62 },
  { day: 'Wed', appointments: 58 },
  { day: 'Thu', appointments: 71 },
  { day: 'Fri', appointments: 84 },
  { day: 'Sat', appointments: 39 },
  { day: 'Sun', appointments: 21 },
];

export const subscriptionPlans = [
  { id: 1, name: 'Starter', price: 299, hospitals: 12, features: ['Up to 50 beds', '10 doctors', 'Basic analytics', 'Email support'] },
  { id: 2, name: 'Professional', price: 699, hospitals: 28, features: ['Up to 300 beds', '60 doctors', 'Advanced analytics', 'SMS & Email', 'Lab module', 'Pharmacy module'] },
  { id: 3, name: 'Enterprise', price: 1499, hospitals: 15, features: ['Unlimited beds', 'Unlimited doctors', 'AI features', '24/7 support', 'White-label', 'All modules', 'Custom integrations'] },
];

export const notifications = [
  { id: 1, type: 'emergency', title: 'Emergency Alert', message: 'Patient David Williams (P005) requires immediate attention in ICU', time: '2 min ago', read: false, icon: 'alert' },
  { id: 2, type: 'appointment', title: 'New Appointment', message: 'Appointment A009 booked for Dr. James Wilson on Jan 26', time: '15 min ago', read: false, icon: 'calendar' },
  { id: 3, type: 'pharmacy', title: 'Low Stock Alert', message: 'Omeprazole 20mg is critically low (12 units remaining)', time: '1 hour ago', read: false, icon: 'warning' },
  { id: 4, type: 'billing', title: 'Payment Received', message: 'Invoice INV003 payment of $15,600 received from Robert Chen', time: '2 hours ago', read: true, icon: 'money' },
  { id: 5, type: 'lab', title: 'Report Ready', message: 'Lab report for John Smith (CBC) is ready for review', time: '3 hours ago', read: true, icon: 'lab' },
  { id: 6, type: 'system', title: 'Hospital Approval Needed', message: 'Green Valley Clinic has applied for platform access', time: '5 hours ago', read: true, icon: 'hospital' },
];

export const prescriptions = [
  { id: 'PR001', patient: 'John Smith', patientId: 'P001', doctor: 'Dr. James Wilson', date: '2024-01-25', medicines: [{ name: 'Metformin 500mg', dosage: '1 tab', frequency: 'Twice daily', duration: '30 days' }, { name: 'Lisinopril 10mg', dosage: '1 tab', frequency: 'Once daily', duration: '30 days' }, { name: 'Aspirin 100mg', dosage: '1 tab', frequency: 'Once daily', duration: '30 days' }], notes: 'Take with meals. Avoid alcohol.', status: 'dispensed' },
  { id: 'PR002', patient: 'Emily Johnson', patientId: 'P002', doctor: 'Dr. Sarah Lee', date: '2024-01-24', medicines: [{ name: 'Folic Acid 5mg', dosage: '1 tab', frequency: 'Once daily', duration: '90 days' }, { name: 'Iron Supplement', dosage: '1 cap', frequency: 'Once daily', duration: '90 days' }], notes: 'Take iron with vitamin C for better absorption.', status: 'pending' },
  { id: 'PR003', patient: 'David Williams', patientId: 'P005', doctor: 'Dr. James Wilson', date: '2024-01-23', medicines: [{ name: 'Aspirin 100mg', dosage: '1 tab', frequency: 'Once daily', duration: 'Ongoing' }, { name: 'Atorvastatin 20mg', dosage: '1 tab', frequency: 'Once daily at night', duration: 'Ongoing' }, { name: 'Metoprolol 50mg', dosage: '1 tab', frequency: 'Twice daily', duration: 'Ongoing' }], notes: 'Critical care follow-up required.', status: 'dispensed' },
];

export const departments = [
  { id: 1, name: 'Cardiology', head: 'Dr. James Wilson', beds: 45, staff: 18, patients: 245, status: 'active' },
  { id: 2, name: 'Gynecology', head: 'Dr. Sarah Lee', beds: 30, staff: 12, patients: 198, status: 'active' },
  { id: 3, name: 'Orthopedics', head: 'Dr. Raj Patel', beds: 40, staff: 15, patients: 189, status: 'active' },
  { id: 4, name: 'Neurology', head: 'Dr. Emily Thomas', beds: 25, staff: 10, patients: 142, status: 'active' },
  { id: 5, name: 'Pediatrics', head: 'Dr. Lisa Park', beds: 35, staff: 14, patients: 267, status: 'active' },
  { id: 6, name: 'General Medicine', head: 'Dr. Arun Kumar', beds: 60, staff: 22, patients: 199, status: 'active' },
  { id: 7, name: 'ICU', head: 'Dr. James Wilson', beds: 20, staff: 30, patients: 12, status: 'active' },
  { id: 8, name: 'Emergency', head: 'Dr. Mark Davis', beds: 15, staff: 25, patients: 34, status: 'active' },
];

export const inventory = [
  { id: 'EQ001', name: 'ECG Machine', category: 'Cardiac', department: 'Cardiology', status: 'operational', lastMaintenance: '2024-01-10', nextMaintenance: '2024-04-10', quantity: 4, value: 12000 },
  { id: 'EQ002', name: 'Ventilator', category: 'Respiratory', department: 'ICU', status: 'operational', lastMaintenance: '2024-01-05', nextMaintenance: '2024-02-05', quantity: 8, value: 25000 },
  { id: 'EQ003', name: 'MRI Scanner', category: 'Imaging', department: 'Radiology', status: 'maintenance', lastMaintenance: '2024-01-20', nextMaintenance: '2024-01-27', quantity: 1, value: 850000 },
  { id: 'EQ004', name: 'Patient Monitor', category: 'Monitoring', department: 'ICU', status: 'operational', lastMaintenance: '2024-01-12', nextMaintenance: '2024-03-12', quantity: 20, value: 8500 },
  { id: 'EQ005', name: 'Surgical Table', category: 'Surgery', department: 'Surgery', status: 'operational', lastMaintenance: '2023-12-20', nextMaintenance: '2024-03-20', quantity: 5, value: 18000 },
];
