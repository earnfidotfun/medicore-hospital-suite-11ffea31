// Demo data for the Medicore HMS UI. Replace with real queries when wiring the backend.

export type Patient = {
  id: string;
  mrn: string;
  name: string;
  age: number;
  sex: "Male" | "Female";
  phone: string;
  blood: string;
  status: "Admitted" | "Outpatient" | "Discharged" | "Critical";
  ward?: string;
  doctor: string;
  lastVisit: string;
  balance: number;
  allergies: string[];
  conditions: string[];
};

export const patients: Patient[] = [
  { id: "p1", mrn: "MC-10421", name: "Adaeze Okafor", age: 34, sex: "Female", phone: "+234 803 112 4401", blood: "O+", status: "Admitted", ward: "Ward B · Bed 4", doctor: "Dr. Bello", lastVisit: "Today", balance: 48500, allergies: ["Penicillin"], conditions: ["Hypertension"] },
  { id: "p2", mrn: "MC-10422", name: "Tunde Bakare", age: 58, sex: "Male", phone: "+234 802 774 1290", blood: "A+", status: "Critical", ward: "ICU · Bed 2", doctor: "Dr. Musa", lastVisit: "Today", balance: 212000, allergies: [], conditions: ["Type 2 diabetes", "CKD stage 3"] },
  { id: "p3", mrn: "MC-10423", name: "Grace Eze", age: 27, sex: "Female", phone: "+234 809 554 7781", blood: "B+", status: "Outpatient", doctor: "Dr. Bello", lastVisit: "Yesterday", balance: 0, allergies: ["Sulfa"], conditions: ["Pregnancy · 24w"] },
  { id: "p4", mrn: "MC-10424", name: "Ibrahim Sani", age: 45, sex: "Male", phone: "+234 806 221 3345", blood: "O-", status: "Outpatient", doctor: "Dr. Adeyemi", lastVisit: "2 days ago", balance: 12000, allergies: [], conditions: ["Asthma"] },
  { id: "p5", mrn: "MC-10425", name: "Chiamaka Nwosu", age: 8, sex: "Female", phone: "+234 701 334 9087", blood: "A-", status: "Admitted", ward: "Paeds · Bed 1", doctor: "Dr. Okon", lastVisit: "Today", balance: 31000, allergies: ["Peanuts"], conditions: ["Malaria"] },
  { id: "p6", mrn: "MC-10426", name: "Samuel Adeyemi", age: 66, sex: "Male", phone: "+234 805 990 1123", blood: "AB+", status: "Discharged", doctor: "Dr. Musa", lastVisit: "Last week", balance: 0, allergies: [], conditions: ["Post-op hernia"] },
  { id: "p7", mrn: "MC-10427", name: "Fatima Lawal", age: 39, sex: "Female", phone: "+234 813 445 6672", blood: "B-", status: "Outpatient", doctor: "Dr. Adeyemi", lastVisit: "Today", balance: 7500, allergies: [], conditions: ["Migraine"] },
  { id: "p8", mrn: "MC-10428", name: "Emeka Obi", age: 51, sex: "Male", phone: "+234 816 778 2234", blood: "O+", status: "Admitted", ward: "Ward A · Bed 7", doctor: "Dr. Bello", lastVisit: "Today", balance: 96000, allergies: ["Latex"], conditions: ["Pneumonia"] },
  { id: "p9", mrn: "MC-10429", name: "Blessing Johnson", age: 31, sex: "Female", phone: "+234 708 112 0098", blood: "A+", status: "Outpatient", doctor: "Dr. Okon", lastVisit: "3 days ago", balance: 0, allergies: [], conditions: [] },
  { id: "p10", mrn: "MC-10430", name: "Yusuf Garba", age: 72, sex: "Male", phone: "+234 803 667 4410", blood: "O+", status: "Admitted", ward: "Ward A · Bed 2", doctor: "Dr. Musa", lastVisit: "Today", balance: 154000, allergies: ["Aspirin"], conditions: ["Heart failure"] },
];

export type Appointment = {
  id: string; patient: string; patientId: string; time: string; date: string; doctor: string; dept: string;
  type: "Consultation" | "Follow-up" | "Televisit" | "Procedure"; status: "Waiting" | "Checked in" | "In consult" | "Done" | "No-show" | "Booked";
};

export const appointments: Appointment[] = [
  { id: "a1", patient: "Grace Eze", patientId: "p3", time: "08:30", date: "Today", doctor: "Dr. Bello", dept: "Obstetrics", type: "Follow-up", status: "Done" },
  { id: "a2", patient: "Ibrahim Sani", patientId: "p4", time: "09:00", date: "Today", doctor: "Dr. Adeyemi", dept: "Respiratory", type: "Consultation", status: "In consult" },
  { id: "a3", patient: "Fatima Lawal", patientId: "p7", time: "09:30", date: "Today", doctor: "Dr. Adeyemi", dept: "Neurology", type: "Televisit", status: "Checked in" },
  { id: "a4", patient: "Blessing Johnson", patientId: "p9", time: "10:00", date: "Today", doctor: "Dr. Okon", dept: "General", type: "Consultation", status: "Waiting" },
  { id: "a5", patient: "Samuel Adeyemi", patientId: "p6", time: "10:30", date: "Today", doctor: "Dr. Musa", dept: "Surgery", type: "Follow-up", status: "Booked" },
  { id: "a6", patient: "Adaeze Okafor", patientId: "p1", time: "11:00", date: "Today", doctor: "Dr. Bello", dept: "Cardiology", type: "Procedure", status: "Booked" },
  { id: "a7", patient: "Emeka Obi", patientId: "p8", time: "12:00", date: "Today", doctor: "Dr. Bello", dept: "Respiratory", type: "Televisit", status: "Booked" },
  { id: "a8", patient: "Yusuf Garba", patientId: "p10", time: "13:30", date: "Today", doctor: "Dr. Musa", dept: "Cardiology", type: "Follow-up", status: "No-show" },
  { id: "a9", patient: "Chiamaka Nwosu", patientId: "p5", time: "14:00", date: "Tomorrow", doctor: "Dr. Okon", dept: "Paediatrics", type: "Consultation", status: "Booked" },
  { id: "a10", patient: "Tunde Bakare", patientId: "p2", time: "15:00", date: "Tomorrow", doctor: "Dr. Musa", dept: "Nephrology", type: "Televisit", status: "Booked" },
];

export const doctors = ["Dr. Bello", "Dr. Musa", "Dr. Adeyemi", "Dr. Okon"];
export const departments = ["General", "Cardiology", "Obstetrics", "Paediatrics", "Respiratory", "Surgery", "Neurology", "Nephrology"];

export type LabOrder = { id: string; patient: string; patientId: string; test: string; priority: "Routine" | "Urgent" | "STAT"; status: "To Do" | "In progress" | "Waiting" | "Done" | "Failed"; ordered: string; by: string; result?: string };
export const labOrders: LabOrder[] = [
  { id: "LB-2041", patient: "Tunde Bakare", patientId: "p2", test: "Renal function panel", priority: "STAT", status: "In progress", ordered: "07:42", by: "Dr. Musa" },
  { id: "LB-2042", patient: "Adaeze Okafor", patientId: "p1", test: "Lipid profile", priority: "Routine", status: "To Do", ordered: "08:10", by: "Dr. Bello" },
  { id: "LB-2043", patient: "Chiamaka Nwosu", patientId: "p5", test: "Malaria parasite (MP)", priority: "Urgent", status: "Done", ordered: "06:55", by: "Dr. Okon", result: "Positive · P. falciparum ++" },
  { id: "LB-2044", patient: "Emeka Obi", patientId: "p8", test: "Full blood count", priority: "Urgent", status: "Waiting", ordered: "08:30", by: "Dr. Bello" },
  { id: "LB-2045", patient: "Grace Eze", patientId: "p3", test: "Glucose tolerance test", priority: "Routine", status: "Done", ordered: "Yesterday", by: "Dr. Bello", result: "Normal · 6.1 mmol/L at 2h" },
  { id: "LB-2046", patient: "Yusuf Garba", patientId: "p10", test: "BNP", priority: "STAT", status: "To Do", ordered: "09:05", by: "Dr. Musa" },
  { id: "LB-2047", patient: "Ibrahim Sani", patientId: "p4", test: "Chest X-ray", priority: "Routine", status: "Failed", ordered: "08:00", by: "Dr. Adeyemi" },
];
export const labTests = ["Full blood count", "Renal function panel", "Liver function test", "Lipid profile", "Malaria parasite (MP)", "Urinalysis", "HbA1c", "BNP", "Chest X-ray", "Widal"];

export type Rx = { id: string; patient: string; patientId: string; drug: string; dose: string; qty: number; by: string; status: "New" | "Dispensed" | "Partially filled" | "Out of stock"; time: string };
export const prescriptions: Rx[] = [
  { id: "RX-881", patient: "Adaeze Okafor", patientId: "p1", drug: "Amlodipine 10mg", dose: "1 tab daily", qty: 30, by: "Dr. Bello", status: "New", time: "08:22" },
  { id: "RX-882", patient: "Chiamaka Nwosu", patientId: "p5", drug: "Artemether/Lumefantrine", dose: "Weight-based, 3 days", qty: 6, by: "Dr. Okon", status: "Dispensed", time: "07:15" },
  { id: "RX-883", patient: "Emeka Obi", patientId: "p8", drug: "Ceftriaxone 1g IV", dose: "1g 12-hourly", qty: 10, by: "Dr. Bello", status: "Partially filled", time: "08:40" },
  { id: "RX-884", patient: "Ibrahim Sani", patientId: "p4", drug: "Salbutamol inhaler", dose: "2 puffs PRN", qty: 1, by: "Dr. Adeyemi", status: "New", time: "09:12" },
  { id: "RX-885", patient: "Yusuf Garba", patientId: "p10", drug: "Furosemide 40mg", dose: "1 tab morning", qty: 14, by: "Dr. Musa", status: "Out of stock", time: "09:20" },
];
export type Stock = { id: string; name: string; category: string; qty: number; reorder: number; expiry: string; price: number };
export const inventory: Stock[] = [
  { id: "s1", name: "Amlodipine 10mg", category: "Cardio", qty: 420, reorder: 100, expiry: "Aug 2027", price: 150 },
  { id: "s2", name: "Ceftriaxone 1g", category: "Antibiotic", qty: 38, reorder: 50, expiry: "Mar 2027", price: 2500 },
  { id: "s3", name: "Furosemide 40mg", category: "Cardio", qty: 0, reorder: 80, expiry: "—", price: 90 },
  { id: "s4", name: "Paracetamol 500mg", category: "Analgesic", qty: 2400, reorder: 500, expiry: "Jan 2028", price: 20 },
  { id: "s5", name: "Salbutamol inhaler", category: "Respiratory", qty: 22, reorder: 20, expiry: "Feb 2027", price: 3200 },
  { id: "s6", name: "Artemether/Lumefantrine", category: "Antimalarial", qty: 190, reorder: 60, expiry: "Jan 2027", price: 1800 },
];

export type Txn = { id: string; date: string; desc: string; category: string; kind: "Income" | "Expense"; amount: number; method: string };
export const transactions: Txn[] = [
  { id: "t1", date: "Dec 2", desc: "Consultation · Grace Eze", category: "Consultations", kind: "Income", amount: 15000, method: "Card" },
  { id: "t2", date: "Dec 2", desc: "Lab · Renal panel", category: "Laboratory", kind: "Income", amount: 22000, method: "Transfer" },
  { id: "t3", date: "Dec 2", desc: "Oxygen cylinder refill", category: "Supplies", kind: "Expense", amount: 45000, method: "Transfer" },
  { id: "t4", date: "Dec 1", desc: "Pharmacy sales (daily)", category: "Pharmacy", kind: "Income", amount: 184500, method: "Mixed" },
  { id: "t5", date: "Dec 1", desc: "Generator diesel", category: "Utilities", kind: "Expense", amount: 120000, method: "Cash" },
  { id: "t6", date: "Dec 1", desc: "Ward admission · Emeka Obi", category: "Inpatient", kind: "Income", amount: 96000, method: "HMO" },
  { id: "t7", date: "Nov 30", desc: "Nurses' November payroll", category: "Payroll", kind: "Expense", amount: 2450000, method: "Transfer" },
  { id: "t8", date: "Nov 30", desc: "HMO settlement · AXA Mansard", category: "Insurance", kind: "Income", amount: 1320000, method: "Transfer" },
  { id: "t9", date: "Nov 29", desc: "Reagents · Sysmex", category: "Laboratory", kind: "Expense", amount: 380000, method: "Transfer" },
];

export const monthly = [
  { m: "Jul", income: 18.2, expense: 12.1, patients: 1120 },
  { m: "Aug", income: 19.6, expense: 12.8, patients: 1188 },
  { m: "Sep", income: 21.1, expense: 13.4, patients: 1240 },
  { m: "Oct", income: 20.4, expense: 13.9, patients: 1302 },
  { m: "Nov", income: 23.8, expense: 14.2, patients: 1365 },
  { m: "Dec", income: 25.3, expense: 14.6, patients: 1418 },
];
export const weekly = [
  { d: "Mon", visits: 182, admissions: 14 }, { d: "Tue", visits: 205, admissions: 18 }, { d: "Wed", visits: 196, admissions: 12 },
  { d: "Thu", visits: 228, admissions: 21 }, { d: "Fri", visits: 241, admissions: 19 }, { d: "Sat", visits: 132, admissions: 9 }, { d: "Sun", visits: 98, admissions: 6 },
];
export const deptMix = [
  { name: "General", value: 34 }, { name: "Obstetrics", value: 18 }, { name: "Paediatrics", value: 16 }, { name: "Cardiology", value: 14 }, { name: "Other", value: 18 },
];

export type Bed = { id: string; ward: string; label: string; patient?: string; patientId?: string; acuity?: "Stable" | "Watch" | "Critical"; news?: number };
export const beds: Bed[] = [
  { id: "b1", ward: "Ward A", label: "A1" }, { id: "b2", ward: "Ward A", label: "A2", patient: "Yusuf Garba", patientId: "p10", acuity: "Watch", news: 4 },
  { id: "b3", ward: "Ward A", label: "A3" }, { id: "b4", ward: "Ward A", label: "A7", patient: "Emeka Obi", patientId: "p8", acuity: "Watch", news: 5 },
  { id: "b5", ward: "Ward B", label: "B4", patient: "Adaeze Okafor", patientId: "p1", acuity: "Stable", news: 1 }, { id: "b6", ward: "Ward B", label: "B5" },
  { id: "b7", ward: "ICU", label: "ICU2", patient: "Tunde Bakare", patientId: "p2", acuity: "Critical", news: 8 }, { id: "b8", ward: "ICU", label: "ICU3" },
  { id: "b9", ward: "Paeds", label: "P1", patient: "Chiamaka Nwosu", patientId: "p5", acuity: "Stable", news: 2 }, { id: "b10", ward: "Paeds", label: "P2" },
];
export type MedDose = { id: string; patient: string; bed: string; drug: string; route: string; due: string; status: "Due" | "Given" | "Overdue" | "Held" };
export const medRounds: MedDose[] = [
  { id: "m1", patient: "Tunde Bakare", bed: "ICU2", drug: "Insulin actrapid 6IU", route: "SC", due: "08:00", status: "Given" },
  { id: "m2", patient: "Emeka Obi", bed: "A7", drug: "Ceftriaxone 1g", route: "IV", due: "09:00", status: "Overdue" },
  { id: "m3", patient: "Yusuf Garba", bed: "A2", drug: "Furosemide 40mg", route: "PO", due: "10:00", status: "Due" },
  { id: "m4", patient: "Adaeze Okafor", bed: "B4", drug: "Amlodipine 10mg", route: "PO", due: "10:00", status: "Due" },
  { id: "m5", patient: "Chiamaka Nwosu", bed: "P1", drug: "Artemether/Lumefantrine", route: "PO", due: "12:00", status: "Held" },
];
export const fluidBalance = [
  { t: "06:00", input: 250, output: 180 }, { t: "08:00", input: 400, output: 220 }, { t: "10:00", input: 300, output: 350 },
  { t: "12:00", input: 500, output: 300 }, { t: "14:00", input: 200, output: 260 }, { t: "16:00", input: 350, output: 310 },
];
export const vitalsTrend = [
  { t: "Mon", sys: 148, dia: 94, hr: 88, temp: 37.2 }, { t: "Tue", sys: 142, dia: 90, hr: 84, temp: 37.0 }, { t: "Wed", sys: 138, dia: 88, hr: 80, temp: 36.9 },
  { t: "Thu", sys: 135, dia: 86, hr: 78, temp: 36.8 }, { t: "Fri", sys: 130, dia: 84, hr: 76, temp: 36.7 }, { t: "Sat", sys: 128, dia: 82, hr: 74, temp: 36.6 },
];

export type Integration = { id: string; name: string; category: "Payments" | "Messaging" | "Clinical" | "Insurance" | "Accounting" | "Compliance"; desc: string; connected: boolean; logo: string };
export const integrations: Integration[] = [
  { id: "i1", name: "Paystack", category: "Payments", desc: "Card, transfer and USSD payments for bills and deposits.", connected: true, logo: "PS" },
  { id: "i2", name: "Flutterwave", category: "Payments", desc: "Multi-currency payments and payouts.", connected: false, logo: "FW" },
  { id: "i3", name: "Termii SMS", category: "Messaging", desc: "Appointment reminders and OTPs by SMS.", connected: true, logo: "TM" },
  { id: "i4", name: "WhatsApp Business", category: "Messaging", desc: "Two-way patient messaging and results delivery.", connected: false, logo: "WA" },
  { id: "i5", name: "LIS (Sysmex)", category: "Clinical", desc: "Auto-import analyser results into lab orders.", connected: true, logo: "LI" },
  { id: "i6", name: "PACS (Orthanc)", category: "Clinical", desc: "View DICOM imaging from the patient chart.", connected: false, logo: "PX" },
  { id: "i7", name: "E-prescriptions", category: "Clinical", desc: "Send prescriptions to partner pharmacies.", connected: false, logo: "eR" },
  { id: "i8", name: "NHIA Claims", category: "Insurance", desc: "Submit and track national insurance claims.", connected: true, logo: "NH" },
  { id: "i9", name: "QuickBooks", category: "Accounting", desc: "Sync income, expenses and ledger daily.", connected: false, logo: "QB" },
  { id: "i10", name: "SOC 2 + HIPAA", category: "Compliance", desc: "Track audit readiness and evidence collection.", connected: false, logo: "SC" },
];

export type Hl7 = { id: string; type: string; direction: "Inbound" | "Outbound"; system: string; patient: string; status: "Delivered" | "Queued" | "Failed"; time: string };
export const hl7Queue: Hl7[] = [
  { id: "MSG-90121", type: "ORU^R01", direction: "Inbound", system: "LIS Sysmex", patient: "Chiamaka Nwosu", status: "Delivered", time: "09:14" },
  { id: "MSG-90122", type: "ADT^A01", direction: "Outbound", system: "State HIE", patient: "Emeka Obi", status: "Delivered", time: "09:10" },
  { id: "MSG-90123", type: "ORM^O01", direction: "Outbound", system: "LIS Sysmex", patient: "Yusuf Garba", status: "Queued", time: "09:06" },
  { id: "MSG-90124", type: "ADT^A03", direction: "Outbound", system: "State HIE", patient: "Samuel Adeyemi", status: "Failed", time: "08:51" },
  { id: "MSG-90125", type: "ORU^R01", direction: "Inbound", system: "PACS", patient: "Ibrahim Sani", status: "Failed", time: "08:40" },
];

export type Televisit = { id: string; patient: string; patientId: string; doctor: string; time: string; reason: string; status: "Upcoming" | "Waiting room" | "Live" | "Completed" };
export const televisits: Televisit[] = [
  { id: "tv1", patient: "Fatima Lawal", patientId: "p7", doctor: "Dr. Adeyemi", time: "09:30", reason: "Migraine review", status: "Waiting room" },
  { id: "tv2", patient: "Emeka Obi", patientId: "p8", doctor: "Dr. Bello", time: "12:00", reason: "Post-discharge check", status: "Upcoming" },
  { id: "tv3", patient: "Tunde Bakare", patientId: "p2", doctor: "Dr. Musa", time: "Tomorrow 15:00", reason: "Dialysis plan", status: "Upcoming" },
  { id: "tv4", patient: "Grace Eze", patientId: "p3", doctor: "Dr. Bello", time: "Yesterday", reason: "Antenatal Q&A", status: "Completed" },
];

// Platform control
export type Tenant = { id: string; name: string; city: string; plan: "Starter" | "Growth" | "Enterprise"; status: "Active" | "Trial" | "Past due" | "Suspended"; beds: number; staff: number; mrr: number; joined: string; health: number };
export const tenants: Tenant[] = [
  { id: "h1", name: "Lagoon Specialist Hospital", city: "Lagos", plan: "Enterprise", status: "Active", beds: 220, staff: 340, mrr: 1250000, joined: "Mar 2025", health: 98 },
  { id: "h2", name: "St. Mary's Clinic", city: "Abuja", plan: "Growth", status: "Active", beds: 60, staff: 84, mrr: 320000, joined: "Jun 2025", health: 94 },
  { id: "h3", name: "Unity Children's Hospital", city: "Ibadan", plan: "Growth", status: "Past due", beds: 80, staff: 102, mrr: 320000, joined: "Aug 2025", health: 71 },
  { id: "h4", name: "Harbor Eye Centre", city: "Port Harcourt", plan: "Starter", status: "Trial", beds: 12, staff: 18, mrr: 0, joined: "Nov 2026", health: 88 },
  { id: "h5", name: "Northgate Medical", city: "Kano", plan: "Enterprise", status: "Active", beds: 180, staff: 260, mrr: 1100000, joined: "Jan 2026", health: 96 },
  { id: "h6", name: "Crestview Maternity", city: "Enugu", plan: "Starter", status: "Suspended", beds: 20, staff: 25, mrr: 85000, joined: "Feb 2026", health: 40 },
  { id: "h7", name: "Bayside Diagnostics", city: "Lagos", plan: "Growth", status: "Active", beds: 0, staff: 46, mrr: 320000, joined: "Sep 2026", health: 92 },
];
export const platformMrr = [
  { m: "Jul", mrr: 2.4, hospitals: 41 }, { m: "Aug", mrr: 2.7, hospitals: 45 }, { m: "Sep", mrr: 2.9, hospitals: 48 },
  { m: "Oct", mrr: 3.3, hospitals: 53 }, { m: "Nov", mrr: 3.6, hospitals: 57 }, { m: "Dec", mrr: 3.95, hospitals: 61 },
];
export type Plan = { id: string; name: string; price: number; features: string[]; hospitals: number; popular?: boolean };
export const plans: Plan[] = [
  { id: "starter", name: "Starter", price: 85000, hospitals: 22, features: ["Up to 25 staff", "Patients, appointments, billing", "Pharmacy & lab", "Email support"] },
  { id: "growth", name: "Growth", price: 320000, hospitals: 28, popular: true, features: ["Up to 150 staff", "Everything in Starter", "Nursing, inpatient, televisit", "Integration Hub", "Priority support"] },
  { id: "enterprise", name: "Enterprise", price: 1100000, hospitals: 11, features: ["Unlimited staff & branches", "HL7 / FHIR interoperability", "Dedicated success manager", "SLA 99.95%"] },
];
export type Service = { name: string; status: "Operational" | "Degraded" | "Down"; latency: number; uptime: number };
export const services: Service[] = [
  { name: "API gateway", status: "Operational", latency: 84, uptime: 99.99 },
  { name: "Database cluster", status: "Operational", latency: 12, uptime: 99.98 },
  { name: "Job queue", status: "Degraded", latency: 420, uptime: 99.71 },
  { name: "SMS / WhatsApp relay", status: "Operational", latency: 210, uptime: 99.9 },
  { name: "Televisit media", status: "Operational", latency: 64, uptime: 99.95 },
  { name: "File storage", status: "Operational", latency: 38, uptime: 100 },
];
export const auditEvents = [
  { who: "ops@medicore.app", what: "Changed Unity Children's plan to Growth", when: "12 min ago" },
  { who: "system", what: "Auto-suspended Crestview Maternity (60 days past due)", when: "1 h ago" },
  { who: "kemi@medicore.app", what: "Approved trial extension · Harbor Eye", when: "3 h ago" },
  { who: "system", what: "Nightly backups completed (61 tenants)", when: "6 h ago" },
];

export const naira = (n: number) => "₦" + n.toLocaleString("en-NG");
export const nairaShort = (n: number) => (n >= 1_000_000 ? `₦${(n / 1_000_000).toFixed(1)}M` : n >= 1000 ? `₦${Math.round(n / 1000)}k` : `₦${n}`);
