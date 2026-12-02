// Medical-grade demo seed data for every module. Deterministic (no Math.random at module scope).
import { patients, doctors } from "./mock";

let s = 7;
const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const pick = <T,>(a: readonly T[]) => a[Math.floor(rnd() * a.length)]!;
export const TODAY = "2026-12-02";

// ---------- Front desk / clinical floor ----------
export type QueueEntry = { id: string; token: string; patientId: string; patient: string; dept: string; doctor: string; triage: "Red" | "Orange" | "Yellow" | "Green"; complaint: string; arrived: string; stage: "Waiting" | "Triage" | "In consult" | "Lab" | "Pharmacy" | "Billing" | "Done"; vitals?: string };
export const queue: QueueEntry[] = [
  { id: "q1", token: "A-014", patientId: "p4", patient: "Ibrahim Sani", dept: "Respiratory", doctor: "Dr. Adeyemi", triage: "Yellow", complaint: "Wheeze, 2 days", arrived: "08:42", stage: "In consult", vitals: "SpO₂ 94% · RR 22" },
  { id: "q2", token: "A-015", patientId: "p9", patient: "Blessing Johnson", dept: "General", doctor: "Dr. Okon", triage: "Green", complaint: "Routine check", arrived: "08:55", stage: "Waiting" },
  { id: "q3", token: "A-016", patientId: "p7", patient: "Fatima Lawal", dept: "Neurology", doctor: "Dr. Adeyemi", triage: "Yellow", complaint: "Severe headache", arrived: "09:05", stage: "Triage" },
  { id: "q4", token: "E-003", patientId: "p2", patient: "Tunde Bakare", dept: "Nephrology", doctor: "Dr. Musa", triage: "Red", complaint: "Breathlessness, oedema", arrived: "09:10", stage: "Lab", vitals: "BP 172/104 · HR 112" },
  { id: "q5", token: "A-017", patientId: "p3", patient: "Grace Eze", dept: "Obstetrics", doctor: "Dr. Bello", triage: "Green", complaint: "ANC 24 weeks", arrived: "09:18", stage: "Pharmacy" },
  { id: "q6", token: "A-018", patientId: "p6", patient: "Samuel Adeyemi", dept: "Surgery", doctor: "Dr. Musa", triage: "Green", complaint: "Post-op review", arrived: "09:26", stage: "Billing" },
  { id: "q7", token: "E-004", patientId: "p10", patient: "Yusuf Garba", dept: "Cardiology", doctor: "Dr. Musa", triage: "Orange", complaint: "Chest tightness", arrived: "09:31", stage: "Waiting", vitals: "BP 150/96 · HR 98" },
];
export type Visit = { id: string; patientId: string; patient: string; date: string; dept: string; doctor: string; type: "OPD" | "Emergency" | "Follow-up" | "Televisit"; diagnosis: string; bill: number; status: "Open" | "Closed" };
export const visits: Visit[] = Array.from({ length: 24 }, (_, i) => {
  const p = patients[i % patients.length]!;
  return { id: `V-${5200 + i}`, patientId: p.id, patient: p.name, date: `2026-${i < 8 ? "12-0" + (2 - Math.floor(i / 4) || 1) : "11-" + (28 - (i % 20)).toString().padStart(2, "0")}`, dept: pick(["General", "Cardiology", "Obstetrics", "Paediatrics", "Surgery", "Respiratory"]), doctor: pick(doctors), type: pick(["OPD", "OPD", "Follow-up", "Emergency", "Televisit"] as const), diagnosis: pick(["Essential hypertension (I10)", "Malaria, unspecified (B54)", "Asthma (J45.9)", "Normal pregnancy supervision (Z34)", "Type 2 DM (E11.9)", "Pneumonia (J18.9)", "Migraine (G43.9)"]), bill: Math.round(rnd() * 80 + 10) * 500, status: i < 6 ? "Open" : "Closed" };
});

// ---------- EMR ----------
export type VitalRow = { id: string; patientId: string; at: string; bp: string; hr: number; temp: number; spo2: number; rr: number; weight: number; by: string };
export const vitals: VitalRow[] = patients.flatMap((p, pi) => Array.from({ length: 6 }, (_, i) => ({ id: `vt-${p.id}-${i}`, patientId: p.id, at: `Dec ${2 - Math.floor(i / 3)}, ${String(20 - i * 3).padStart(2, "0")}:00`.replace("Dec 0", "Nov 30"), bp: `${118 + ((pi * 7 + i * 5) % 40)}/${76 + ((pi * 3 + i * 2) % 22)}`, hr: 68 + ((pi * 5 + i * 7) % 40), temp: Math.round((36.4 + ((pi + i) % 6) * 0.3) * 10) / 10, spo2: 93 + ((pi + i * 3) % 7), rr: 14 + ((pi + i) % 9), weight: 58 + pi * 4, by: pick(["Nurse Amaka Obi", "Nurse Joy Etim", "Nurse Bisi Ade"]) })));
export type Note = { id: string; patientId: string; at: string; by: string; s: string; o: string; a: string; p: string };
export const soapNotes: Note[] = patients.map((p, i) => ({ id: `sn-${p.id}`, patientId: p.id, at: "Dec 2, 08:40", by: p.doctor, s: ["Reports improved breathing overnight.", "Headache 6/10, photophobia.", "No complaints; fetal movements felt."][i % 3]!, o: ["Chest: scattered wheeze, SpO₂ 95% RA.", "Alert, no focal deficit, BP 132/84.", "Fundal height 24 cm, FHR 144."][i % 3]!, a: p.conditions[0] ?? "Well adult", p: ["Continue nebs 6-hourly, review labs at noon.", "Analgesia, hydration, review in 48 h.", "Routine ANC, iron/folate, next visit 4 weeks."][i % 3]! }));
export type Dx = { id: string; patientId: string; code: string; label: string; kind: "Primary" | "Secondary"; since: string; status: "Active" | "Resolved" };
export const diagnoses: Dx[] = patients.flatMap((p) => p.conditions.map((c, i) => ({ id: `dx-${p.id}-${i}`, patientId: p.id, code: ({ Hypertension: "I10", "Type 2 diabetes": "E11.9", "CKD stage 3": "N18.3", Asthma: "J45.9", Malaria: "B54", Pneumonia: "J18.9", "Heart failure": "I50.9", Migraine: "G43.9" } as Record<string, string>)[c] ?? "Z00.0", label: c, kind: i === 0 ? "Primary" as const : "Secondary" as const, since: "2025", status: "Active" as const })));
export type Attachment = { id: string; patientId: string; name: string; kind: string; size: string; at: string; by: string };
export const attachments: Attachment[] = patients.slice(0, 6).flatMap((p) => [
  { id: `f-${p.id}-1`, patientId: p.id, name: "Referral letter.pdf", kind: "Referral", size: "214 KB", at: "Nov 28", by: "Front desk" },
  { id: `f-${p.id}-2`, patientId: p.id, name: "Chest X-ray.jpg", kind: "Imaging", size: "1.8 MB", at: "Dec 1", by: "Radiology" },
]);
export type Consent = { id: string; patientId: string; patient: string; type: string; signedBy: string; date: string; status: "Signed" | "Pending" | "Revoked"; expires: string };
export const consents: Consent[] = patients.map((p, i) => ({ id: `cs-${i}`, patientId: p.id, patient: p.name, type: ["General treatment", "Surgical procedure", "Data sharing (HIE)", "Blood transfusion", "Telemedicine"][i % 5]!, signedBy: i % 4 === 0 ? "Next of kin" : "Patient", date: `Nov ${20 + (i % 10)}`, status: i === 3 ? "Pending" : i === 7 ? "Revoked" : "Signed", expires: "Nov 2027" }));

// ---------- Inpatient ----------
export type Bed = { id: string; ward: "ICU" | "General" | "Maternity" | "Pediatric"; label: string; status: "Occupied" | "Available" | "Cleaning" | "Reserved" | "Maintenance"; patientId?: string; patient?: string; since?: string; doctor?: string };
const wardDef: [Bed["ward"], number][] = [["ICU", 8], ["General", 20], ["Maternity", 12], ["Pediatric", 10]];
const occ: Record<string, string> = { "ICU-2": "p2", "General-4": "p1", "General-7": "p8", "General-2": "p10", "Pediatric-1": "p5" };
export const beds: Bed[] = wardDef.flatMap(([ward, n]) => Array.from({ length: n }, (_, i) => {
  const key = `${ward}-${i + 1}`; const pid = occ[key]; const p = patients.find((x) => x.id === pid);
  const r = rnd();
  const status: Bed["status"] = p ? "Occupied" : r < 0.42 ? "Occupied" : r < 0.55 ? "Cleaning" : r < 0.62 ? "Reserved" : r < 0.66 ? "Maintenance" : "Available";
  const filler = status === "Occupied" && !p ? pick(["Musa Danjuma", "Ngozi Umeh", "Kelechi Ibe", "Aisha Bello", "Precious Okoro", "Rita Akpan", "Baby of Joy Eke", "Hauwa Sule"]) : undefined;
  return { id: key, ward, label: `${ward.slice(0, 3).toUpperCase()}-${String(i + 1).padStart(2, "0")}`, status, ...(p ? { patientId: p.id, patient: p.name, doctor: p.doctor, since: "Nov 29" } : filler ? { patient: filler, doctor: pick(doctors), since: `Nov ${24 + Math.floor(rnd() * 8)}` } : {}) };
}));
export type Adt = { id: string; kind: "Admission" | "Transfer" | "Discharge"; patient: string; from: string; to: string; at: string; by: string };
export const adtLog: Adt[] = [
  { id: "adt1", kind: "Admission", patient: "Emeka Obi", from: "Emergency", to: "General · GEN-07", at: "Dec 1, 14:20", by: "Dr. Bello" },
  { id: "adt2", kind: "Transfer", patient: "Tunde Bakare", from: "General · GEN-11", to: "ICU · ICU-02", at: "Dec 1, 22:05", by: "Dr. Musa" },
  { id: "adt3", kind: "Discharge", patient: "Samuel Adeyemi", from: "General · GEN-09", to: "Home", at: "Nov 28, 11:00", by: "Dr. Musa" },
  { id: "adt4", kind: "Admission", patient: "Chiamaka Nwosu", from: "OPD", to: "Pediatric · PED-01", at: "Dec 2, 06:40", by: "Dr. Okon" },
];
export type MarDose = { id: string; patientId: string; patient: string; drug: string; dose: string; route: string; due: string; status: "Due" | "Given" | "Held" | "Overdue"; givenBy?: string };
export const mar: MarDose[] = [
  { id: "m1", patientId: "p8", patient: "Emeka Obi", drug: "Ceftriaxone", dose: "1 g", route: "IV", due: "08:00", status: "Given", givenBy: "Nurse Amaka" },
  { id: "m2", patientId: "p8", patient: "Emeka Obi", drug: "Paracetamol", dose: "1 g", route: "PO", due: "10:00", status: "Due" },
  { id: "m3", patientId: "p2", patient: "Tunde Bakare", drug: "Furosemide", dose: "40 mg", route: "IV", due: "06:00", status: "Overdue" },
  { id: "m4", patientId: "p2", patient: "Tunde Bakare", drug: "Insulin (soluble)", dose: "6 IU", route: "SC", due: "12:00", status: "Due" },
  { id: "m5", patientId: "p5", patient: "Chiamaka Nwosu", drug: "Artesunate", dose: "2.4 mg/kg", route: "IV", due: "08:00", status: "Given", givenBy: "Nurse Joy" },
  { id: "m6", patientId: "p10", patient: "Yusuf Garba", drug: "Bisoprolol", dose: "2.5 mg", route: "PO", due: "09:00", status: "Held" },
  { id: "m7", patientId: "p1", patient: "Adaeze Okafor", drug: "Amlodipine", dose: "10 mg", route: "PO", due: "09:00", status: "Given", givenBy: "Nurse Bisi" },
];
export type Fluid = { id: string; patientId: string; time: string; kind: "Intake" | "Output"; route: string; ml: number };
export const fluids: Fluid[] = [
  { id: "fl1", patientId: "p2", time: "06:00", kind: "Intake", route: "IV N/S", ml: 500 }, { id: "fl2", patientId: "p2", time: "08:00", kind: "Output", route: "Urine", ml: 350 },
  { id: "fl3", patientId: "p2", time: "10:00", kind: "Intake", route: "Oral", ml: 200 }, { id: "fl4", patientId: "p2", time: "12:00", kind: "Output", route: "Urine", ml: 420 },
  { id: "fl5", patientId: "p8", time: "08:00", kind: "Intake", route: "IV D5W", ml: 1000 }, { id: "fl6", patientId: "p8", time: "11:00", kind: "Output", route: "Urine", ml: 600 },
];
export type OrCase = { id: string; theatre: "OR 1" | "OR 2" | "OR 3"; patient: string; procedure: string; surgeon: string; anaesthetist: string; start: string; durationMin: number; date: string; status: "Scheduled" | "In progress" | "Recovery" | "Completed" | "Cancelled" };
export const orCases: OrCase[] = [
  { id: "or1", theatre: "OR 1", patient: "Adaeze Okafor", procedure: "Laparoscopic cholecystectomy", surgeon: "Dr. Musa", anaesthetist: "Dr. Ikenna", start: "08:00", durationMin: 120, date: TODAY, status: "In progress" },
  { id: "or2", theatre: "OR 2", patient: "Grace Eze", procedure: "Cervical cerclage", surgeon: "Dr. Bello", anaesthetist: "Dr. Ikenna", start: "10:30", durationMin: 45, date: TODAY, status: "Scheduled" },
  { id: "or3", theatre: "OR 1", patient: "Musa Danjuma", procedure: "Inguinal hernia repair", surgeon: "Dr. Musa", anaesthetist: "Dr. Sade", start: "11:00", durationMin: 90, date: TODAY, status: "Scheduled" },
  { id: "or4", theatre: "OR 3", patient: "Kelechi Ibe", procedure: "ORIF left radius", surgeon: "Dr. Adeyemi", anaesthetist: "Dr. Sade", start: "07:30", durationMin: 100, date: TODAY, status: "Recovery" },
  { id: "or5", theatre: "OR 2", patient: "Hauwa Sule", procedure: "Elective caesarean section", surgeon: "Dr. Bello", anaesthetist: "Dr. Ikenna", start: "14:00", durationMin: 60, date: TODAY, status: "Scheduled" },
];
export type BloodUnit = { id: string; group: string; component: "Whole blood" | "Packed RBC" | "FFP" | "Platelets"; volume: number; collected: string; expires: string; status: "Available" | "Reserved" | "Issued" | "Expired"; donor: string };
const groups = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"];
export const bloodUnits: BloodUnit[] = Array.from({ length: 30 }, (_, i) => ({ id: `BU-${7100 + i}`, group: groups[(i * 3) % 8]!, component: pick(["Whole blood", "Packed RBC", "Packed RBC", "FFP", "Platelets"] as const), volume: pick([250, 350, 450]), collected: `Nov ${3 + (i % 27)}`, expires: `${i % 9 === 0 ? "Dec 4" : "Jan " + (5 + (i % 25))}`, status: i % 11 === 0 ? "Issued" : i % 7 === 0 ? "Reserved" : "Available", donor: pick(["Olu Ade", "Ifeoma Nnaji", "Garba Bala", "Tosin Ola", "Uche Eze", "Zainab Musa"]) }));
export type Donor = { id: string; name: string; group: string; phone: string; lastDonation: string; donations: number; eligible: boolean };
export const donors: Donor[] = [
  { id: "d1", name: "Olu Ade", group: "O+", phone: "+234 803 221 0091", lastDonation: "Nov 12", donations: 9, eligible: false },
  { id: "d2", name: "Ifeoma Nnaji", group: "A-", phone: "+234 806 117 4432", lastDonation: "Aug 30", donations: 4, eligible: true },
  { id: "d3", name: "Garba Bala", group: "B+", phone: "+234 809 554 1203", lastDonation: "Jul 18", donations: 12, eligible: true },
  { id: "d4", name: "Tosin Ola", group: "O-", phone: "+234 813 990 2210", lastDonation: "Sep 25", donations: 6, eligible: true },
  { id: "d5", name: "Zainab Musa", group: "AB+", phone: "+234 701 223 8876", lastDonation: "Nov 26", donations: 2, eligible: false },
];
export type CrossMatch = { id: string; patient: string; group: string; units: number; component: string; requestedBy: string; status: "Pending" | "Compatible" | "Incompatible" | "Issued"; at: string };
export const crossMatches: CrossMatch[] = [
  { id: "xm1", patient: "Tunde Bakare", group: "A+", units: 2, component: "Packed RBC", requestedBy: "Dr. Musa", status: "Compatible", at: "Dec 2, 07:30" },
  { id: "xm2", patient: "Hauwa Sule", group: "O+", units: 2, component: "Whole blood", requestedBy: "Dr. Bello", status: "Pending", at: "Dec 2, 09:15" },
  { id: "xm3", patient: "Kelechi Ibe", group: "B+", units: 1, component: "Packed RBC", requestedBy: "Dr. Adeyemi", status: "Issued", at: "Dec 1, 18:40" },
];

// ---------- Lab ----------
export type LabTemplate = { id: string; name: string; category: string; specimen: string; tat: string; price: number; params: { name: string; unit: string; low: number; high: number }[] };
export const labTemplates: LabTemplate[] = [
  { id: "lt1", name: "Full blood count", category: "Haematology", specimen: "EDTA blood", tat: "2 h", price: 6500, params: [{ name: "Haemoglobin", unit: "g/dL", low: 12, high: 16 }, { name: "WBC", unit: "×10⁹/L", low: 4, high: 11 }, { name: "Platelets", unit: "×10⁹/L", low: 150, high: 400 }, { name: "PCV", unit: "%", low: 36, high: 48 }] },
  { id: "lt2", name: "Renal function panel", category: "Chemistry", specimen: "Serum", tat: "3 h", price: 12000, params: [{ name: "Creatinine", unit: "µmol/L", low: 60, high: 110 }, { name: "Urea", unit: "mmol/L", low: 2.5, high: 7.8 }, { name: "Potassium", unit: "mmol/L", low: 3.5, high: 5.1 }, { name: "Sodium", unit: "mmol/L", low: 135, high: 145 }] },
  { id: "lt3", name: "Lipid profile", category: "Chemistry", specimen: "Serum (fasting)", tat: "4 h", price: 9500, params: [{ name: "Total cholesterol", unit: "mmol/L", low: 0, high: 5.2 }, { name: "LDL", unit: "mmol/L", low: 0, high: 3.4 }, { name: "HDL", unit: "mmol/L", low: 1, high: 3 }, { name: "Triglycerides", unit: "mmol/L", low: 0, high: 1.7 }] },
  { id: "lt4", name: "Malaria parasite (MP)", category: "Parasitology", specimen: "EDTA blood", tat: "1 h", price: 2500, params: [{ name: "Parasite density", unit: "/µL", low: 0, high: 0 }] },
  { id: "lt5", name: "BNP", category: "Chemistry", specimen: "EDTA plasma", tat: "2 h", price: 28000, params: [{ name: "BNP", unit: "pg/mL", low: 0, high: 100 }] },
  { id: "lt6", name: "HbA1c", category: "Chemistry", specimen: "EDTA blood", tat: "6 h", price: 8000, params: [{ name: "HbA1c", unit: "%", low: 4, high: 5.7 }] },
];
export type Specimen = { id: string; orderId: string; patient: string; type: string; collected: string; by: string; location: "Collected" | "In transit" | "Received" | "Processing" | "Stored" | "Rejected"; barcode: string };
export const specimens: Specimen[] = [
  { id: "sp1", orderId: "LB-2041", patient: "Tunde Bakare", type: "Serum", collected: "07:50", by: "Chidi Okon", location: "Processing", barcode: "SPC-889021" },
  { id: "sp2", orderId: "LB-2043", patient: "Chiamaka Nwosu", type: "EDTA blood", collected: "07:02", by: "Chidi Okon", location: "Stored", barcode: "SPC-889022" },
  { id: "sp3", orderId: "LB-2044", patient: "Emeka Obi", type: "EDTA blood", collected: "08:41", by: "Nurse Amaka", location: "In transit", barcode: "SPC-889023" },
  { id: "sp4", orderId: "LB-2047", patient: "Ibrahim Sani", type: "Imaging", collected: "08:10", by: "Radiology", location: "Rejected", barcode: "SPC-889024" },
];
export const labResults: Record<string, Record<string, number>> = {
  "LB-2041": { Creatinine: 248, Urea: 18.4, Potassium: 5.9, Sodium: 133 },
  "LB-2043": { "Parasite density": 42000 },
  "LB-2045": { HbA1c: 5.4 },
};

// ---------- Pharmacy ----------
export type Batch = { id: string; drug: string; batch: string; qty: number; expiry: string; cost: number; price: number; supplier: string; category: string; reorder: number };
export const batches: Batch[] = [
  { id: "b1", drug: "Amlodipine 10mg", batch: "AM2407", qty: 420, expiry: "2027-08-31", cost: 90, price: 150, supplier: "Emzor Pharma", category: "Cardio", reorder: 100 },
  { id: "b2", drug: "Ceftriaxone 1g", batch: "CF2311", qty: 38, expiry: "2027-03-31", cost: 1600, price: 2500, supplier: "Fidson", category: "Antibiotic", reorder: 50 },
  { id: "b3", drug: "Furosemide 40mg", batch: "FU2302", qty: 0, expiry: "2026-12-20", cost: 50, price: 90, supplier: "Emzor Pharma", category: "Cardio", reorder: 80 },
  { id: "b4", drug: "Paracetamol 500mg", batch: "PC2410", qty: 2400, expiry: "2028-01-31", cost: 8, price: 20, supplier: "May & Baker", category: "Analgesic", reorder: 500 },
  { id: "b5", drug: "Salbutamol inhaler", batch: "SB2405", qty: 22, expiry: "2027-02-28", cost: 2100, price: 3200, supplier: "GSK Nigeria", category: "Respiratory", reorder: 20 },
  { id: "b6", drug: "Artemether/Lumefantrine", batch: "AL2408", qty: 190, expiry: "2026-12-28", cost: 1100, price: 1800, supplier: "Fidson", category: "Antimalarial", reorder: 60 },
  { id: "b7", drug: "Metformin 500mg", batch: "MF2409", qty: 860, expiry: "2027-11-30", cost: 25, price: 45, supplier: "Emzor Pharma", category: "Diabetes", reorder: 200 },
  { id: "b8", drug: "Omeprazole 20mg", batch: "OM2401", qty: 64, expiry: "2027-01-15", cost: 60, price: 120, supplier: "May & Baker", category: "GI", reorder: 100 },
  { id: "b9", drug: "Insulin soluble 100IU/mL", batch: "IN2406", qty: 18, expiry: "2027-04-30", cost: 6500, price: 9000, supplier: "Novo Nordisk", category: "Diabetes", reorder: 15 },
  { id: "b10", drug: "Oxytocin 10IU", batch: "OX2410", qty: 120, expiry: "2027-06-30", cost: 350, price: 600, supplier: "Fidson", category: "Obstetric", reorder: 40 },
];
export type PurchaseOrder = { id: string; supplier: string; items: { drug: string; qty: number; cost: number }[]; date: string; status: "Draft" | "Sent" | "Received" | "Cancelled" };
export const purchaseOrders: PurchaseOrder[] = [
  { id: "PO-3301", supplier: "Emzor Pharma", items: [{ drug: "Furosemide 40mg", qty: 500, cost: 50 }], date: "Dec 1", status: "Sent" },
  { id: "PO-3300", supplier: "Fidson", items: [{ drug: "Ceftriaxone 1g", qty: 200, cost: 1600 }, { drug: "Oxytocin 10IU", qty: 100, cost: 350 }], date: "Nov 27", status: "Received" },
];
export const suppliers = ["Emzor Pharma", "Fidson", "May & Baker", "GSK Nigeria", "Novo Nordisk"];

// ---------- HR (LinkHMS) ----------
export type Staff = { id: string; name: string; role: string; dept: string; unit: string; email: string; phone: string; type: "Full-time" | "Part-time" | "Locum" | "Consultant"; status: "Active" | "On leave" | "Onboarding" | "Suspended"; joined: string; license?: string; licenseExpiry?: string; salary: number; grade: string };
const staffSeed: [string, string, string, string, Staff["type"]][] = [
  ["Dr. Tolu Bello", "Chief Medical Officer", "Medicine", "Administration", "Full-time"], ["Dr. Ahmed Musa", "Consultant Surgeon", "Surgery", "General Surgery", "Consultant"],
  ["Dr. Funmi Adeyemi", "Consultant Physician", "Medicine", "Respiratory", "Consultant"], ["Dr. Effiong Okon", "Paediatrician", "Paediatrics", "General Paeds", "Full-time"],
  ["Dr. Ikenna Obi", "Anaesthetist", "Surgery", "Theatre", "Locum"], ["Dr. Sade Williams", "Anaesthetist", "Surgery", "Theatre", "Part-time"],
  ["Nurse Amaka Obi", "Senior Staff Nurse", "Nursing", "Ward A", "Full-time"], ["Nurse Joy Etim", "Staff Nurse", "Nursing", "Paediatric Ward", "Full-time"],
  ["Nurse Bisi Ade", "Staff Nurse", "Nursing", "ICU", "Full-time"], ["Nurse Hauwa Ali", "Midwife", "Nursing", "Maternity", "Full-time"],
  ["Pharm. Ade Musa", "Chief Pharmacist", "Pharmacy", "Dispensary", "Full-time"], ["Chidi Okon", "Medical Lab Scientist", "Laboratory", "Chemistry", "Full-time"],
  ["Halima Yusuf", "Cashier", "Finance", "Revenue", "Full-time"], ["Ruth Eze", "Receptionist", "Front Office", "Reception", "Full-time"],
  ["Kemi Adebayo", "Hospital Administrator", "Administration", "Management", "Full-time"], ["Victor Nwachukwu", "Biomedical Engineer", "Facilities", "Biomedical", "Full-time"],
];
export const staff: Staff[] = staffSeed.map(([name, role, dept, unit, type], i) => ({ id: `st${i + 1}`, name, role, dept, unit, type, email: name.toLowerCase().replace(/^(dr|nurse|pharm)\.? /, "").replace(/[^a-z ]/g, "").split(" ").join(".") + "@lagoonhospital.ng", phone: `+234 80${i % 9} ${100 + i * 37} ${2000 + i * 113}`, status: i === 8 ? "On leave" : i === 15 ? "Onboarding" : "Active", joined: `${2019 + (i % 7)}-0${1 + (i % 9)}-15`, ...(/Dr\.|Nurse|Pharm|Lab/.test(name + role) ? { license: `${/Nurse/.test(name) ? "NMCN" : /Pharm/.test(name) ? "PCN" : /Lab/.test(role) ? "MLSCN" : "MDCN"}/${40000 + i * 311}`, licenseExpiry: i === 4 ? "2026-12-18" : i === 9 ? "2026-11-30" : i === 11 ? "2027-01-10" : `2027-0${1 + (i % 8)}-28` } : {}), salary: (/Consultant|Chief/.test(role) ? 1450000 : /Dr\./.test(name) ? 900000 : /Nurse/.test(name) ? 380000 : 260000), grade: /Consultant|Chief/.test(role) ? "CONHESS 15" : /Dr\./.test(name) ? "CONHESS 12" : "CONHESS 8" }));
export type Dept = { id: string; name: string; head: string; parent?: string; units: string[]; budget: number; spent: number; costCentre: string };
export const departmentsTree: Dept[] = [
  { id: "dp1", name: "Medicine", head: "Dr. Tolu Bello", units: ["Respiratory", "Cardiology", "Nephrology", "Administration"], budget: 48000000, spent: 31200000, costCentre: "CC-100" },
  { id: "dp2", name: "Surgery", head: "Dr. Ahmed Musa", units: ["General Surgery", "Orthopaedics", "Theatre"], budget: 62000000, spent: 47800000, costCentre: "CC-200" },
  { id: "dp3", name: "Paediatrics", head: "Dr. Effiong Okon", units: ["General Paeds", "NICU"], budget: 21000000, spent: 12100000, costCentre: "CC-300" },
  { id: "dp4", name: "Nursing", head: "Nurse Amaka Obi", units: ["Ward A", "ICU", "Paediatric Ward", "Maternity"], budget: 54000000, spent: 40100000, costCentre: "CC-400" },
  { id: "dp5", name: "Pharmacy", head: "Pharm. Ade Musa", units: ["Dispensary", "Stores"], budget: 36000000, spent: 29900000, costCentre: "CC-500" },
  { id: "dp6", name: "Laboratory", head: "Chidi Okon", units: ["Chemistry", "Haematology", "Microbiology"], budget: 18000000, spent: 9800000, costCentre: "CC-600" },
  { id: "dp7", name: "Finance", head: "Halima Yusuf", parent: "Administration", units: ["Revenue", "Accounts"], budget: 8000000, spent: 5100000, costCentre: "CC-700" },
  { id: "dp8", name: "Front Office", head: "Ruth Eze", parent: "Administration", units: ["Reception", "Records"], budget: 5000000, spent: 3300000, costCentre: "CC-800" },
];
export const PERMISSIONS = [
  { group: "Patients & EMR", items: ["patients.view", "patients.edit", "emr.notes", "emr.prescribe"] },
  { group: "Inpatient", items: ["beds.manage", "mar.administer", "theatre.schedule"] },
  { group: "Diagnostics", items: ["lab.process", "lab.verify", "pharmacy.dispense", "inventory.manage"] },
  { group: "Finance", items: ["billing.create", "billing.refund", "claims.manage", "ledger.view"] },
  { group: "Administration", items: ["staff.manage", "roles.manage", "settings.manage", "reports.export"] },
] as const;
export type RoleDef = { id: string; name: string; template: boolean; members: number; perms: string[] };
const allPerms = PERMISSIONS.flatMap((g) => g.items as readonly string[]);
export const roleDefs: RoleDef[] = [
  { id: "r1", name: "Hospital Owner", template: true, members: 1, perms: [...allPerms] },
  { id: "r2", name: "Doctor", template: true, members: 6, perms: ["patients.view", "patients.edit", "emr.notes", "emr.prescribe", "theatre.schedule", "lab.verify"] },
  { id: "r3", name: "Nurse", template: true, members: 4, perms: ["patients.view", "emr.notes", "beds.manage", "mar.administer"] },
  { id: "r4", name: "Pharmacist", template: true, members: 1, perms: ["patients.view", "pharmacy.dispense", "inventory.manage"] },
  { id: "r5", name: "Lab Technician", template: true, members: 1, perms: ["patients.view", "lab.process"] },
  { id: "r6", name: "Cashier", template: true, members: 1, perms: ["billing.create", "ledger.view"] },
  { id: "r7", name: "Receptionist", template: true, members: 1, perms: ["patients.view", "patients.edit", "billing.create"] },
  { id: "r8", name: "Ward Supervisor", template: false, members: 2, perms: ["patients.view", "emr.notes", "beds.manage", "mar.administer", "staff.manage"] },
];
export type Invite = { id: string; email: string; name: string; role: string; dept: string; sent: string; stage: "Invited" | "Accepted" | "Documents" | "Credential check" | "Orientation" | "Active" | "Expired" };
export const invites: Invite[] = [
  { id: "iv1", email: "dr.chika@gmail.com", name: "Dr. Chika Nwosu", role: "Doctor", dept: "Medicine", sent: "Nov 30", stage: "Credential check" },
  { id: "iv2", email: "mary.ike@yahoo.com", name: "Mary Ike", role: "Nurse", dept: "Nursing", sent: "Dec 1", stage: "Documents" },
  { id: "iv3", email: "tunji.lab@gmail.com", name: "Tunji Afolabi", role: "Lab Technician", dept: "Laboratory", sent: "Dec 2", stage: "Invited" },
  { id: "iv4", email: "ngozi.p@outlook.com", name: "Ngozi Peters", role: "Pharmacist", dept: "Pharmacy", sent: "Nov 14", stage: "Expired" },
  { id: "iv5", email: "victor.n@lagoonhospital.ng", name: "Victor Nwachukwu", role: "Ward Supervisor", dept: "Facilities", sent: "Nov 25", stage: "Orientation" },
];
export type Shift = { id: string; staffId: string; date: string; kind: "Day" | "Night" | "On-call" | "Off"; unit: string };
const days = ["2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"];
export const shifts: Shift[] = staff.filter((x) => /Dr\.|Nurse|Pharm|Lab/.test(x.name + x.role)).flatMap((x, i) => days.map((d, j) => ({ id: `sh-${x.id}-${j}`, staffId: x.id, date: d, unit: x.unit, kind: (["Day", "Day", "Night", "Off", "Day", "On-call", "Off"] as const)[(i + j) % 7]! })));
export type Leave = { id: string; staffId: string; name: string; kind: "Annual" | "Sick" | "Maternity" | "Study" | "Compassionate"; from: string; to: string; days: number; status: "Pending" | "Approved" | "Rejected"; reason: string };
export const leaves: Leave[] = [
  { id: "lv1", staffId: "st9", name: "Nurse Bisi Ade", kind: "Annual", from: "2026-12-01", to: "2026-12-14", days: 10, status: "Approved", reason: "Annual leave" },
  { id: "lv2", staffId: "st8", name: "Nurse Joy Etim", kind: "Sick", from: "2026-12-03", to: "2026-12-04", days: 2, status: "Pending", reason: "Flu, doctor's note attached" },
  { id: "lv3", staffId: "st3", name: "Dr. Funmi Adeyemi", kind: "Study", from: "2026-12-10", to: "2026-12-12", days: 3, status: "Pending", reason: "WACP update course" },
];
export type Credential = { id: string; staffId: string; name: string; license: string; body: string; expiry: string; cme: number; cmeRequired: number; malpractice: string; malpracticeExpiry: string; privileges: string[] };
export const credentials: Credential[] = staff.filter((x) => x.license).map((x, i) => ({ id: `cr-${x.id}`, staffId: x.id, name: x.name, license: x.license!, body: x.license!.split("/")[0]!, expiry: x.licenseExpiry!, cme: [42, 18, 30, 12, 8, 26, 50, 20, 35, 10, 40, 22][i % 12]!, cmeRequired: 40, malpractice: /Dr\./.test(x.name) ? pick(["AXA Mansard", "Leadway", "AIICO"]) : "—", malpracticeExpiry: /Dr\./.test(x.name) ? (i === 2 ? "2026-12-15" : "2027-06-30") : "—", privileges: /Surgeon/.test(x.role) ? ["Major surgery", "Laparoscopy", "Admitting"] : /Anaesth/.test(x.role) ? ["General anaesthesia", "Regional blocks"] : /Dr\./.test(x.name) ? ["Admitting", "Prescribing", "Procedures (minor)"] : /Nurse|Midwife/.test(x.name + x.role) ? ["IV cannulation", "Medication administration"] : ["Dispensing"] }));
export type Split = { id: string; consultant: string; service: string; billed: number; share: number; status: "Pending" | "Approved" | "Paid"; month: string };
export const splits: Split[] = [
  { id: "sp-1", consultant: "Dr. Ahmed Musa", service: "Laparoscopic cholecystectomy ×3", billed: 2850000, share: 40, status: "Approved", month: "Nov 2026" },
  { id: "sp-2", consultant: "Dr. Funmi Adeyemi", service: "Specialist consults ×64", billed: 960000, share: 50, status: "Pending", month: "Nov 2026" },
  { id: "sp-3", consultant: "Dr. Ikenna Obi", service: "Anaesthesia sessions ×18", billed: 1260000, share: 35, status: "Paid", month: "Oct 2026" },
  { id: "sp-4", consultant: "Dr. Ahmed Musa", service: "Hernia repairs ×5", billed: 1750000, share: 40, status: "Paid", month: "Oct 2026" },
];

// ---------- Revenue cycle ----------
export type Charge = { id: string; code: string; name: string; category: "Consultation" | "Laboratory" | "Radiology" | "Procedure" | "Ward" | "Pharmacy"; price: number; hmoPrice: number; active: boolean };
export const chargeMaster: Charge[] = [
  { id: "c1", code: "CON-001", name: "General consultation", category: "Consultation", price: 10000, hmoPrice: 8000, active: true },
  { id: "c2", code: "CON-002", name: "Specialist consultation", category: "Consultation", price: 20000, hmoPrice: 15000, active: true },
  { id: "c3", code: "LAB-010", name: "Full blood count", category: "Laboratory", price: 6500, hmoPrice: 5000, active: true },
  { id: "c4", code: "LAB-020", name: "Renal function panel", category: "Laboratory", price: 12000, hmoPrice: 9500, active: true },
  { id: "c5", code: "LAB-030", name: "Malaria parasite (MP)", category: "Laboratory", price: 2500, hmoPrice: 2000, active: true },
  { id: "c6", code: "RAD-001", name: "Chest X-ray (PA)", category: "Radiology", price: 15000, hmoPrice: 12000, active: true },
  { id: "c7", code: "RAD-010", name: "Obstetric ultrasound", category: "Radiology", price: 18000, hmoPrice: 14000, active: true },
  { id: "c8", code: "PRC-101", name: "Wound dressing", category: "Procedure", price: 5000, hmoPrice: 4000, active: true },
  { id: "c9", code: "PRC-300", name: "Caesarean section", category: "Procedure", price: 650000, hmoPrice: 480000, active: true },
  { id: "c10", code: "WRD-001", name: "General ward (per day)", category: "Ward", price: 25000, hmoPrice: 20000, active: true },
  { id: "c11", code: "WRD-010", name: "ICU bed (per day)", category: "Ward", price: 120000, hmoPrice: 95000, active: true },
  { id: "c12", code: "PRC-200", name: "Laparoscopic cholecystectomy", category: "Procedure", price: 950000, hmoPrice: 780000, active: true },
];
export type InvoiceLine = { desc: string; qty: number; price: number };
export type Invoice = { id: string; patientId: string; patient: string; date: string; lines: InvoiceLine[]; paid: number; payer: "Self-pay" | "HMO" | "Corporate"; payerName?: string; status: "Draft" | "Unpaid" | "Part-paid" | "Paid" | "Void" };
export const invoices: Invoice[] = [
  { id: "INV-10231", patientId: "p1", patient: "Adaeze Okafor", date: "Dec 2", lines: [{ desc: "Specialist consultation", qty: 1, price: 20000 }, { desc: "Lipid profile", qty: 1, price: 9500 }, { desc: "General ward (per day)", qty: 3, price: 25000 }], paid: 56000, payer: "Self-pay", status: "Part-paid" },
  { id: "INV-10230", patientId: "p2", patient: "Tunde Bakare", date: "Dec 2", lines: [{ desc: "ICU bed (per day)", qty: 1, price: 120000 }, { desc: "Renal function panel", qty: 2, price: 12000 }, { desc: "Specialist consultation", qty: 1, price: 20000 }], paid: 0, payer: "HMO", payerName: "AXA Mansard", status: "Unpaid" },
  { id: "INV-10229", patientId: "p3", patient: "Grace Eze", date: "Dec 1", lines: [{ desc: "General consultation", qty: 1, price: 10000 }, { desc: "Obstetric ultrasound", qty: 1, price: 18000 }], paid: 28000, payer: "Self-pay", status: "Paid" },
  { id: "INV-10228", patientId: "p8", patient: "Emeka Obi", date: "Dec 1", lines: [{ desc: "General ward (per day)", qty: 2, price: 25000 }, { desc: "Chest X-ray (PA)", qty: 1, price: 15000 }, { desc: "Full blood count", qty: 1, price: 6500 }], paid: 0, payer: "Corporate", payerName: "Dangote Group", status: "Unpaid" },
  { id: "INV-10227", patientId: "p5", patient: "Chiamaka Nwosu", date: "Dec 2", lines: [{ desc: "Malaria parasite (MP)", qty: 1, price: 2500 }, { desc: "General ward (per day)", qty: 1, price: 25000 }, { desc: "Artemether/Lumefantrine", qty: 1, price: 1800 }], paid: 0, payer: "Self-pay", status: "Unpaid" },
  { id: "INV-10226", patientId: "p4", patient: "Ibrahim Sani", date: "Nov 30", lines: [{ desc: "General consultation", qty: 1, price: 10000 }, { desc: "Salbutamol inhaler", qty: 1, price: 3200 }], paid: 13200, payer: "HMO", payerName: "Hygeia HMO", status: "Paid" },
];
export type Claim = { id: string; invoiceId: string; patient: string; hmo: string; amount: number; approved?: number; submitted: string; status: "Draft" | "Submitted" | "Under review" | "Approved" | "Rejected" | "Paid"; preauth: string; diagnosis: string; notes: { at: string; text: string }[] };
export const claims: Claim[] = [
  { id: "CLM-4410", invoiceId: "INV-10230", patient: "Tunde Bakare", hmo: "AXA Mansard", amount: 164000, submitted: "Dec 2", status: "Submitted", preauth: "PA-88201", diagnosis: "N18.3 · CKD stage 3", notes: [{ at: "Dec 2, 10:10", text: "Submitted via HMO portal" }] },
  { id: "CLM-4409", invoiceId: "INV-10226", patient: "Ibrahim Sani", hmo: "Hygeia HMO", amount: 13200, approved: 13200, submitted: "Nov 30", status: "Paid", preauth: "PA-87990", diagnosis: "J45.9 · Asthma", notes: [{ at: "Nov 30", text: "Submitted" }, { at: "Dec 1", text: "Approved in full" }, { at: "Dec 2", text: "Remittance received" }] },
  { id: "CLM-4405", invoiceId: "INV-10198", patient: "Yusuf Garba", hmo: "Leadway Health", amount: 412000, approved: 350000, submitted: "Nov 22", status: "Approved", preauth: "PA-87512", diagnosis: "I50.9 · Heart failure", notes: [{ at: "Nov 22", text: "Submitted" }, { at: "Nov 26", text: "Partially approved: ICU days capped at 3" }] },
  { id: "CLM-4401", invoiceId: "INV-10170", patient: "Fatima Lawal", hmo: "Reliance HMO", amount: 48000, submitted: "Nov 18", status: "Rejected", preauth: "—", diagnosis: "G43.9 · Migraine", notes: [{ at: "Nov 18", text: "Submitted" }, { at: "Nov 21", text: "Rejected: MRI not covered on Bronze plan" }] },
  { id: "CLM-4398", invoiceId: "INV-10155", patient: "Grace Eze", hmo: "Hygeia HMO", amount: 96000, submitted: "Nov 15", status: "Under review", preauth: "PA-87100", diagnosis: "Z34 · ANC", notes: [{ at: "Nov 15", text: "Submitted" }] },
];
export type Contract = { id: string; company: string; kind: "Corporate retainer" | "HMO" | "NHIA"; employees: number; limit: number; used: number; start: string; end: string; discount: number; status: "Active" | "Expiring" | "Expired" };
export const contracts: Contract[] = [
  { id: "ct1", company: "Dangote Group", kind: "Corporate retainer", employees: 420, limit: 25000000, used: 14200000, start: "2026-01-01", end: "2026-12-31", discount: 10, status: "Expiring" },
  { id: "ct2", company: "Access Bank Plc", kind: "Corporate retainer", employees: 180, limit: 12000000, used: 3900000, start: "2026-04-01", end: "2027-03-31", discount: 8, status: "Active" },
  { id: "ct3", company: "AXA Mansard", kind: "HMO", employees: 1240, limit: 60000000, used: 28400000, start: "2026-01-01", end: "2027-12-31", discount: 15, status: "Active" },
  { id: "ct4", company: "Hygeia HMO", kind: "HMO", employees: 960, limit: 40000000, used: 22100000, start: "2025-07-01", end: "2027-06-30", discount: 15, status: "Active" },
  { id: "ct5", company: "NHIA Formal Sector", kind: "NHIA", employees: 2100, limit: 30000000, used: 30500000, start: "2025-01-01", end: "2026-11-30", discount: 25, status: "Expired" },
];
export type Ledger = { id: string; date: string; account: string; desc: string; debit: number; credit: number; ref: string };
export const ledger: Ledger[] = [
  { id: "gl1", date: "Dec 2", account: "1000 · Cash at hand", desc: "Cashier shift A takings", debit: 284500, credit: 0, ref: "SH-A-1202" },
  { id: "gl2", date: "Dec 2", account: "4000 · Consultation revenue", desc: "Cashier shift A takings", debit: 0, credit: 184500, ref: "SH-A-1202" },
  { id: "gl3", date: "Dec 2", account: "4100 · Pharmacy revenue", desc: "Cashier shift A takings", debit: 0, credit: 100000, ref: "SH-A-1202" },
  { id: "gl4", date: "Dec 1", account: "1200 · HMO receivables", desc: "AXA Mansard claims batch", debit: 1320000, credit: 0, ref: "HMO-1101" },
  { id: "gl5", date: "Dec 1", account: "4200 · Inpatient revenue", desc: "AXA Mansard claims batch", debit: 0, credit: 1320000, ref: "HMO-1101" },
  { id: "gl6", date: "Dec 1", account: "5100 · Utilities", desc: "Generator diesel", debit: 120000, credit: 0, ref: "EXP-0331" },
  { id: "gl7", date: "Dec 1", account: "1000 · Cash at hand", desc: "Generator diesel", debit: 0, credit: 120000, ref: "EXP-0331" },
];
export type ShiftClose = { id: string; cashier: string; shift: "Morning" | "Afternoon" | "Night"; date: string; expected: number; counted: number; card: number; transfer: number; status: "Open" | "Balanced" | "Variance" };
export const shiftCloses: ShiftClose[] = [
  { id: "sc1", cashier: "Halima Yusuf", shift: "Morning", date: "Dec 2", expected: 284500, counted: 0, card: 112000, transfer: 96500, status: "Open" },
  { id: "sc2", cashier: "Halima Yusuf", shift: "Night", date: "Dec 1", expected: 98000, counted: 98000, card: 22000, transfer: 41000, status: "Balanced" },
  { id: "sc3", cashier: "Ruth Eze", shift: "Afternoon", date: "Dec 1", expected: 176000, counted: 171500, card: 54000, transfer: 70000, status: "Variance" },
];

// ---------- Operations ----------
export type Asset = { id: string; tag: string; name: string; location: string; vendor: string; purchased: string; value: number; nextService: string; status: "In service" | "Due service" | "Under repair" | "Retired" };
export const assets: Asset[] = [
  { id: "as1", tag: "BME-0012", name: "Mindray BeneView T8 monitor", location: "ICU", vendor: "Mindray", purchased: "2023-04-11", value: 6800000, nextService: "2026-12-10", status: "Due service" },
  { id: "as2", tag: "BME-0031", name: "Dräger Savina 300 ventilator", location: "ICU", vendor: "Dräger", purchased: "2022-09-02", value: 18500000, nextService: "2027-02-01", status: "In service" },
  { id: "as3", tag: "BME-0047", name: "Sysmex XN-550 analyser", location: "Laboratory", vendor: "Sysmex", purchased: "2024-01-20", value: 22000000, nextService: "2027-01-15", status: "In service" },
  { id: "as4", tag: "BME-0052", name: "GE Logiq P9 ultrasound", location: "Radiology", vendor: "GE Healthcare", purchased: "2023-06-30", value: 31000000, nextService: "2026-12-04", status: "Under repair" },
  { id: "as5", tag: "BME-0060", name: "Philips HeartStart defibrillator", location: "Emergency", vendor: "Philips", purchased: "2021-11-14", value: 4200000, nextService: "2027-03-20", status: "In service" },
  { id: "as6", tag: "FAC-0003", name: "Perkins 250kVA generator", location: "Power house", vendor: "Mikano", purchased: "2020-05-05", value: 45000000, nextService: "2026-12-06", status: "Due service" },
];
export type HkTask = { id: string; area: string; kind: "Terminal clean" | "Routine clean" | "Spill" | "Linen change"; assignee: string; requested: string; status: "Pending" | "In progress" | "Done" | "Inspected" };
export const hkTasks: HkTask[] = beds.filter((b) => b.status === "Cleaning").map((b, i) => ({ id: `hk-${b.id}`, area: `${b.ward} · ${b.label}`, kind: i % 2 ? "Terminal clean" : "Routine clean", assignee: pick(["Grace Udo", "Musa Idris", "Peace Okon"]), requested: `${7 + i}:${i % 2 ? "15" : "40"}`, status: i % 3 === 0 ? "In progress" : "Pending" }));
export type Ambulance = { id: string; unit: string; plate: string; crew: string; status: "Available" | "Dispatched" | "On scene" | "Returning" | "Maintenance"; lastTrip: string };
export const ambulances: Ambulance[] = [
  { id: "amb1", unit: "Lagoon 1 · ALS", plate: "LND 482 KJ", crew: "Paramedic Tobi, Nurse Ese", status: "Dispatched", lastTrip: "09:22" },
  { id: "amb2", unit: "Lagoon 2 · BLS", plate: "LND 119 AA", crew: "Paramedic Sule, Driver Ken", status: "Available", lastTrip: "Yesterday" },
  { id: "amb3", unit: "Lagoon 3 · BLS", plate: "EPE 774 XY", crew: "—", status: "Maintenance", lastTrip: "Nov 28" },
];
export type Dispatch = { id: string; unitId: string; caller: string; address: string; reason: string; priority: "P1" | "P2" | "P3"; at: string; status: "Open" | "Closed" };
export const dispatches: Dispatch[] = [
  { id: "ds1", unitId: "amb1", caller: "Mrs. Adeleke", address: "14 Bourdillon Rd, Ikoyi", reason: "Fall, suspected hip fracture (78F)", priority: "P2", at: "09:22", status: "Open" },
  { id: "ds2", unitId: "amb2", caller: "Lekki Phase 1 security", address: "Admiralty Way, Lekki", reason: "RTA, 2 casualties", priority: "P1", at: "Yesterday 18:05", status: "Closed" },
];
export type Immunization = { id: string; patient: string; dob: string; vaccine: string; dose: string; due: string; given?: string; status: "Given" | "Due" | "Overdue" };
export const immunizations: Immunization[] = [
  { id: "im1", patient: "Baby of Grace Eze", dob: "2026-10-04", vaccine: "Pentavalent", dose: "2nd", due: "2026-12-02", status: "Due" },
  { id: "im2", patient: "Chiamaka Nwosu", dob: "2018-03-12", vaccine: "Measles-Rubella booster", dose: "Booster", due: "2026-11-15", status: "Overdue" },
  { id: "im3", patient: "Baby of Hauwa Sule", dob: "2026-11-28", vaccine: "BCG", dose: "Birth", due: "2026-11-28", given: "2026-11-28", status: "Given" },
  { id: "im4", patient: "Baby of Hauwa Sule", dob: "2026-11-28", vaccine: "OPV 0 / Hep B 0", dose: "Birth", due: "2026-11-28", given: "2026-11-28", status: "Given" },
  { id: "im5", patient: "Tobi Bakare", dob: "2025-12-20", vaccine: "Yellow fever", dose: "Single", due: "2026-12-20", status: "Due" },
  { id: "im6", patient: "Grace Eze", dob: "1999-05-10", vaccine: "Tetanus-diphtheria (Td)", dose: "TT2", due: "2026-11-20", status: "Overdue" },
];
export type Branch = { id: string; name: string; city: string; beds: number; staff: number; manager: string; status: "Active" | "Setting up" };
export const branches: Branch[] = [
  { id: "br1", name: "Lagoon Specialist · Ikoyi", city: "Lagos", beds: 50, staff: 142, manager: "Kemi Adebayo", status: "Active" },
  { id: "br2", name: "Lagoon Specialist · Lekki", city: "Lagos", beds: 32, staff: 88, manager: "Dr. Tolu Bello", status: "Active" },
  { id: "br3", name: "Lagoon Clinic · Abuja", city: "Abuja", beds: 12, staff: 26, manager: "Ruth Eze", status: "Setting up" },
];

// ---------- Communications ----------
export type Notice = { id: string; title: string; body: string; author: string; at: string; audience: string; pinned: boolean; priority: "Normal" | "Important" | "Urgent" };
export const notices: Notice[] = [
  { id: "nt1", title: "Generator maintenance Saturday 6–8 AM", body: "Expect a brief switch to inverter power. ICU and theatre are on the dedicated UPS line.", author: "Facilities", at: "Dec 2, 07:30", audience: "All staff", pinned: true, priority: "Important" },
  { id: "nt2", title: "Updated sepsis bundle protocol", body: "Start antibiotics within 1 hour of recognition. The new checklist is in the EMR order sets.", author: "Dr. Tolu Bello", at: "Dec 1, 16:00", audience: "Clinical", pinned: false, priority: "Urgent" },
  { id: "nt3", title: "December roster published", body: "Please review your shifts and request swaps by Dec 5.", author: "HR", at: "Nov 29, 12:00", audience: "All staff", pinned: false, priority: "Normal" },
];
export type Mail = { id: string; folder: "Inbox" | "Sent" | "Drafts" | "Archive"; from: string; to: string; subject: string; body: string; at: string; read: boolean; starred: boolean };
export const mails: Mail[] = [
  { id: "ml1", folder: "Inbox", from: "Dr. Ahmed Musa", to: "Kemi Adebayo", subject: "Theatre 2 anaesthesia machine", body: "The vaporiser on OR 2 is leaking. Biomed has been informed; can we prioritise the replacement PO?", at: "09:12", read: false, starred: true },
  { id: "ml2", folder: "Inbox", from: "Halima Yusuf", to: "Kemi Adebayo", subject: "Shift variance Dec 1", body: "There was a ₦4,500 shortfall on the afternoon shift. Reconciliation notes attached.", at: "08:40", read: false, starred: false },
  { id: "ml3", folder: "Inbox", from: "AXA Mansard Claims", to: "Kemi Adebayo", subject: "Remittance advice: Nov batch", body: "Please find the November remittance advice for 42 claims totalling ₦1,320,000.", at: "Yesterday", read: true, starred: false },
  { id: "ml4", folder: "Sent", from: "Kemi Adebayo", to: "All consultants", subject: "Revenue split statements", body: "October statements are now available in the HR hub.", at: "Nov 30", read: true, starred: false },
];
export type Broadcast = { id: string; title: string; channel: "SMS" | "WhatsApp" | "Push"; audience: string; recipients: number; sent: string; delivered: number; status: "Sent" | "Scheduled" | "Failed" };
export const broadcasts: Broadcast[] = [
  { id: "bc1", title: "Free BP screening this Saturday", channel: "WhatsApp", audience: "All patients", recipients: 4820, sent: "Nov 30", delivered: 4611, status: "Sent" },
  { id: "bc2", title: "Appointment reminders (tomorrow)", channel: "SMS", audience: "Booked patients", recipients: 64, sent: "Daily 18:00", delivered: 0, status: "Scheduled" },
  { id: "bc3", title: "Code Blue drill at 14:00", channel: "Push", audience: "Clinical staff", recipients: 96, sent: "Nov 28", delivered: 96, status: "Sent" },
];

// ---------- Website ----------
export type WebPage = { id: string; title: string; slug: string; status: "Published" | "Draft"; updated: string; blocks: { id: string; kind: "Hero" | "Text" | "Services" | "Doctors" | "Booking" | "Contact"; heading: string; body: string }[] };
export const webPages: WebPage[] = [
  { id: "wp1", title: "Home", slug: "/", status: "Published", updated: "Nov 28", blocks: [{ id: "b1", kind: "Hero", heading: "Specialist care, close to home", body: "24/7 emergency, theatre and ICU in the heart of Ikoyi." }, { id: "b2", kind: "Services", heading: "Our services", body: "Cardiology · Obstetrics · Paediatrics · Surgery" }, { id: "b3", kind: "Booking", heading: "Book a visit", body: "Pick a doctor and time that suits you." }] },
  { id: "wp2", title: "Our doctors", slug: "/doctors", status: "Published", updated: "Nov 20", blocks: [{ id: "b4", kind: "Doctors", heading: "Meet the team", body: "Consultants across 8 specialties." }] },
  { id: "wp3", title: "Maternity packages", slug: "/maternity", status: "Draft", updated: "Dec 1", blocks: [{ id: "b5", kind: "Text", heading: "Antenatal to delivery", body: "Packages from ₦450,000 including scans and delivery." }] },
  { id: "wp4", title: "Contact", slug: "/contact", status: "Published", updated: "Oct 3", blocks: [{ id: "b6", kind: "Contact", heading: "Find us", body: "12 Awolowo Road, Ikoyi, Lagos · +234 1 280 0000" }] },
];
export type Post = { id: string; title: string; excerpt: string; author: string; category: string; status: "Published" | "Draft" | "Scheduled"; date: string; views: number };
export const posts: Post[] = [
  { id: "po1", title: "5 signs your blood pressure needs attention", excerpt: "Headaches and dizziness can be early warnings.", author: "Dr. Tolu Bello", category: "Heart health", status: "Published", date: "Nov 25", views: 1840 },
  { id: "po2", title: "Malaria in children: when to come in", excerpt: "Fever in a child under five is always urgent.", author: "Dr. Effiong Okon", category: "Paediatrics", status: "Published", date: "Nov 12", views: 2310 },
  { id: "po3", title: "What to pack for delivery day", excerpt: "A practical checklist from our midwives.", author: "Nurse Hauwa Ali", category: "Maternity", status: "Draft", date: "Dec 1", views: 0 },
];

// ---------- Audit ----------
export type AuditRow = { id: string; at: string; user: string; role: string; action: string; entity: string; ip: string };
export const auditLog: AuditRow[] = [
  { id: "au1", at: "Dec 2, 09:31", user: "Dr. Tolu Bello", role: "CMO", action: "Viewed record", entity: "Patient MC-10422", ip: "10.0.2.14" },
  { id: "au2", at: "Dec 2, 09:20", user: "Pharm. Ade Musa", role: "Pharmacist", action: "Dispensed", entity: "RX-882", ip: "10.0.2.31" },
  { id: "au3", at: "Dec 2, 09:05", user: "Halima Yusuf", role: "Cashier", action: "Payment received ₦56,000", entity: "INV-10231", ip: "10.0.2.40" },
  { id: "au4", at: "Dec 2, 08:58", user: "Kemi Adebayo", role: "Owner", action: "Changed role permissions", entity: "Ward Supervisor", ip: "10.0.2.2" },
  { id: "au5", at: "Dec 2, 08:41", user: "Chidi Okon", role: "Lab Technician", action: "Result entered", entity: "LB-2043", ip: "10.0.2.22" },
  { id: "au6", at: "Dec 2, 07:12", user: "Ruth Eze", role: "Receptionist", action: "Registered patient", entity: "MC-10430", ip: "10.0.2.50" },
  { id: "au7", at: "Dec 1, 22:05", user: "Dr. Ahmed Musa", role: "Doctor", action: "Transferred patient", entity: "Tunde Bakare → ICU-02", ip: "10.0.2.18" },
];

// ---------- Platform ----------
export type TenantBranch = { id: string; tenantId: string; name: string; city: string };
export const tenantBranches: TenantBranch[] = [
  { id: "tb1", tenantId: "h1", name: "Ikoyi (HQ)", city: "Lagos" }, { id: "tb2", tenantId: "h1", name: "Lekki", city: "Lagos" }, { id: "tb3", tenantId: "h1", name: "Abuja", city: "Abuja" },
  { id: "tb4", tenantId: "h5", name: "Kano Central", city: "Kano" }, { id: "tb5", tenantId: "h5", name: "Kaduna", city: "Kaduna" }, { id: "tb6", tenantId: "h2", name: "Garki", city: "Abuja" },
];
export const MODULES = ["Patients & EMR", "Appointments", "Billing & POS", "Pharmacy", "Laboratory", "Inpatient & wards", "Theatre", "Blood bank", "HR & roster", "Insurance claims", "Televisit", "Website builder", "AI assistant", "HL7/FHIR", "Multi-branch"] as const;
export const planModules: Record<string, string[]> = {
  starter: ["Patients & EMR", "Appointments", "Billing & POS", "Pharmacy", "Laboratory"],
  growth: ["Patients & EMR", "Appointments", "Billing & POS", "Pharmacy", "Laboratory", "Inpatient & wards", "Theatre", "HR & roster", "Insurance claims", "Televisit", "Website builder", "AI assistant"],
  enterprise: [...MODULES],
};
export type Burn = { id: string; feature: string; model: string; tokensPerCall: number; costPer1k: number; markup: number };
export const aiBurn: Burn[] = [
  { id: "ab1", feature: "Patient AI assistant", model: "google/gemini-3-flash-preview", tokensPerCall: 1800, costPer1k: 0.6, markup: 40 },
  { id: "ab2", feature: "SOAP note drafting", model: "google/gemini-3-flash-preview", tokensPerCall: 2600, costPer1k: 0.6, markup: 40 },
  { id: "ab3", feature: "Website copy generator", model: "google/gemini-2.5-flash", tokensPerCall: 3200, costPer1k: 0.4, markup: 30 },
  { id: "ab4", feature: "Discharge summary", model: "google/gemini-2.5-pro", tokensPerCall: 4100, costPer1k: 2.5, markup: 25 },
];
export type PlatformPayment = { id: string; tenant: string; amount: number; method: "Card" | "Transfer" | "Paystack" | "Flutterwave"; date: string; status: "Succeeded" | "Failed" | "Refunded" | "Pending" };
export const platformPayments: PlatformPayment[] = [
  { id: "pp1", tenant: "Lagoon Specialist Hospital", amount: 1250000, method: "Paystack", date: "Dec 1", status: "Succeeded" },
  { id: "pp2", tenant: "Northgate Medical", amount: 1100000, method: "Transfer", date: "Dec 1", status: "Succeeded" },
  { id: "pp3", tenant: "Unity Children's Hospital", amount: 320000, method: "Card", date: "Nov 18", status: "Failed" },
  { id: "pp4", tenant: "St. Mary's Clinic", amount: 320000, method: "Flutterwave", date: "Nov 30", status: "Succeeded" },
  { id: "pp5", tenant: "Bayside Diagnostics", amount: 320000, method: "Paystack", date: "Dec 2", status: "Pending" },
];
export type Provider = { id: string; name: string; channel: "SMS" | "WhatsApp"; senderId: string; status: "Connected" | "Not connected" | "Degraded"; balance: string; sent30d: number; primary: boolean };
export const msgProviders: Provider[] = [
  { id: "mp1", name: "Termii", channel: "SMS", senderId: "MEDICORE", status: "Connected", balance: "₦412,300", sent30d: 182400, primary: true },
  { id: "mp2", name: "Twilio", channel: "SMS", senderId: "+1 415 555 0182", status: "Connected", balance: "$214.80", sent30d: 8120, primary: false },
  { id: "mp3", name: "Meta WhatsApp Cloud", channel: "WhatsApp", senderId: "+234 1 280 0000", status: "Degraded", balance: "Postpaid", sent30d: 96300, primary: true },
  { id: "mp4", name: "Africa's Talking", channel: "SMS", senderId: "—", status: "Not connected", balance: "—", sent30d: 0, primary: false },
];
export type Partner = { id: string; name: string; company: string; region: string; tier: "Silver" | "Gold" | "Platinum"; hospitals: number; earned: number; status: "Active" | "Paused" };
export const partners: Partner[] = [
  { id: "pt1", name: "Obinna Eze", company: "HealthBridge Consult", region: "South-East", tier: "Gold", hospitals: 9, earned: 4820000, status: "Active" },
  { id: "pt2", name: "Aisha Lawal", company: "NorthCare Systems", region: "North-West", tier: "Platinum", hospitals: 14, earned: 8910000, status: "Active" },
  { id: "pt3", name: "Femi Akande", company: "Clinix IT", region: "South-West", tier: "Silver", hospitals: 3, earned: 940000, status: "Paused" },
];
export type PartnerApp = { id: string; name: string; company: string; email: string; region: string; submitted: string; status: "Pending" | "Approved" | "Rejected"; note: string };
export const partnerApps: PartnerApp[] = [
  { id: "pa1", name: "Grace Akpan", company: "Akwa MedTech", email: "grace@akwamed.ng", region: "South-South", submitted: "Dec 1", status: "Pending", note: "Former Sales lead at Philips; 12 hospital relationships." },
  { id: "pa2", name: "Bashir Danladi", company: "Sahel Health IT", email: "bashir@sahelhit.com", region: "North-East", submitted: "Nov 29", status: "Pending", note: "Implements EMRs for state hospitals." },
  { id: "pa3", name: "Tope Ogun", company: "—", email: "tope.o@gmail.com", region: "South-West", submitted: "Nov 20", status: "Rejected", note: "No healthcare background." },
];
export type Payout = { id: string; partner: string; amount: number; requested: string; method: string; status: "Requested" | "Approved" | "Paid" | "Rejected" };
export const payouts: Payout[] = [
  { id: "po-1", partner: "Aisha Lawal", amount: 1250000, requested: "Dec 1", method: "GTBank ••4410", status: "Requested" },
  { id: "po-2", partner: "Obinna Eze", amount: 620000, requested: "Nov 28", method: "Access ••1102", status: "Approved" },
  { id: "po-3", partner: "Aisha Lawal", amount: 980000, requested: "Nov 1", method: "GTBank ••4410", status: "Paid" },
];
export type Course = { id: string; title: string; lessons: number; duration: string; enrolled: number; completed: number; required: boolean };
export const courses: Course[] = [
  { id: "co1", title: "Medicore product fundamentals", lessons: 8, duration: "2 h", enrolled: 26, completed: 21, required: true },
  { id: "co2", title: "Running a hospital demo", lessons: 5, duration: "1 h 15 m", enrolled: 22, completed: 14, required: true },
  { id: "co3", title: "Data migration playbook", lessons: 6, duration: "1 h 40 m", enrolled: 12, completed: 5, required: false },
];

// ---------- Portal ----------
export type Dependent = { id: string; name: string; relation: string; dob: string; mrn: string };
export const dependents: Dependent[] = [
  { id: "dep1", name: "Tobi Okafor", relation: "Son", dob: "2019-06-14", mrn: "MC-10501" },
  { id: "dep2", name: "Chinedu Okafor", relation: "Spouse", dob: "1988-02-02", mrn: "MC-10502" },
];
export type Contact = { id: string; name: string; relation: string; phone: string; primary: boolean };
export const emergencyContacts: Contact[] = [
  { id: "ec1", name: "Chinedu Okafor", relation: "Spouse", phone: "+234 803 991 2201", primary: true },
  { id: "ec2", name: "Ngozi Okafor", relation: "Mother", phone: "+234 802 448 1190", primary: false },
];
