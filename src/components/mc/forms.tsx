import { useState } from "react";
import { toast } from "sonner";
import { ResponsiveSheet } from "./sheet";
import { Btn, Field, inputCls } from "./kit";
import { cn } from "@/lib/utils";
import { departments, doctors, labTests, patients } from "@/lib/mock";

type SheetProps = { open: boolean; onOpenChange: (o: boolean) => void };

function Choice<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: readonly T[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <button type="button" key={o} onClick={() => onChange(o)} className={cn("press h-9 rounded-xl border px-3 text-[13px] font-semibold", value === o ? "border-primary bg-brand-soft text-primary" : "border-border text-muted-foreground hover:text-foreground")}>
          {o}
        </button>
      ))}
    </div>
  );
}

export function NewPatientSheet({ open, onOpenChange, onSave }: SheetProps & { onSave?: (p: { name: string; phone: string; sex: "Male" | "Female"; age: number }) => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState<"Male" | "Female">("Female");
  const save = () => {
    if (!name.trim()) { toast.error("Add the patient's full name"); return; }
    onSave?.({ name: name.trim(), phone, sex, age: Number(age) || 0 });
    toast.success(`${name.trim()} registered`, { description: "MRN assigned and added to today's list." });
    setName(""); setPhone(""); setAge("");
    onOpenChange(false);
  };
  return (
    <ResponsiveSheet open={open} onOpenChange={onOpenChange} title="Register patient" description="Basic details now — complete the profile later." footer={<><Btn variant="outline" onClick={() => onOpenChange(false)}>Cancel</Btn><Btn onClick={save}>Register patient</Btn></>}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" className="sm:col-span-2"><input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ngozi Umeh" autoFocus /></Field>
        <Field label="Phone"><input className={inputCls} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+234…" inputMode="tel" /></Field>
        <Field label="Age"><input className={inputCls} value={age} onChange={(e) => setAge(e.target.value)} inputMode="numeric" placeholder="Years" /></Field>
        <Field label="Sex" className="sm:col-span-2"><Choice value={sex} onChange={setSex} options={["Female", "Male"] as const} /></Field>
      </div>
    </ResponsiveSheet>
  );
}

export function BookAppointmentSheet({ open, onOpenChange, onSave, televisit }: SheetProps & { televisit?: boolean; onSave?: (a: { patientId: string; doctor: string; dept: string; time: string; type: string }) => void }) {
  const [patientId, setPatientId] = useState(patients[0]!.id);
  const [doctor, setDoctor] = useState(doctors[0]!);
  const [dept, setDept] = useState(departments[0]!);
  const [time, setTime] = useState("10:30");
  const [type, setType] = useState<"In person" | "Televisit">(televisit ? "Televisit" : "In person");
  const save = () => {
    onSave?.({ patientId, doctor, dept, time, type });
    const p = patients.find((x) => x.id === patientId);
    toast.success(`Booked ${p?.name ?? "patient"} at ${time}`, { description: `${doctor} · ${type}` });
    onOpenChange(false);
  };
  return (
    <ResponsiveSheet open={open} onOpenChange={onOpenChange} title={televisit ? "Schedule televisit" : "Book appointment"} footer={<><Btn variant="outline" onClick={() => onOpenChange(false)}>Cancel</Btn><Btn onClick={save}>Confirm booking</Btn></>}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Patient" className="sm:col-span-2">
          <select className={inputCls} value={patientId} onChange={(e) => setPatientId(e.target.value)}>{patients.map((p) => <option key={p.id} value={p.id}>{p.name} · {p.mrn}</option>)}</select>
        </Field>
        <Field label="Clinician"><select className={inputCls} value={doctor} onChange={(e) => setDoctor(e.target.value)}>{doctors.map((d) => <option key={d}>{d}</option>)}</select></Field>
        <Field label="Department"><select className={inputCls} value={dept} onChange={(e) => setDept(e.target.value)}>{departments.map((d) => <option key={d}>{d}</option>)}</select></Field>
        <Field label="Time" className="sm:col-span-2">
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
            {["09:00", "09:30", "10:30", "11:00", "13:00", "14:30", "16:00"].map((t) => (
              <button type="button" key={t} onClick={() => setTime(t)} className={cn("press h-10 shrink-0 rounded-xl border px-3.5 text-[13px] font-semibold", time === t ? "border-primary bg-primary text-primary-foreground" : "border-border")}>{t}</button>
            ))}
          </div>
        </Field>
        <Field label="Visit type" className="sm:col-span-2"><Choice value={type} onChange={setType} options={["In person", "Televisit"] as const} /></Field>
      </div>
    </ResponsiveSheet>
  );
}

export function LabOrderSheet({ open, onOpenChange, onSave, patientId: pid }: SheetProps & { patientId?: string; onSave?: (o: { patientId: string; test: string; priority: "Routine" | "Urgent" | "STAT" }) => void }) {
  const [patientId, setPatientId] = useState(pid ?? patients[0]!.id);
  const [test, setTest] = useState(labTests[0]!);
  const [priority, setPriority] = useState<"Routine" | "Urgent" | "STAT">("Routine");
  const save = () => {
    onSave?.({ patientId, test, priority });
    toast.success("Lab order sent", { description: `${test} · ${priority}` });
    onOpenChange(false);
  };
  return (
    <ResponsiveSheet open={open} onOpenChange={onOpenChange} title="New lab order" footer={<><Btn variant="outline" onClick={() => onOpenChange(false)}>Cancel</Btn><Btn onClick={save}>Send to lab</Btn></>}>
      <div className="grid gap-4">
        {!pid && (
          <Field label="Patient"><select className={inputCls} value={patientId} onChange={(e) => setPatientId(e.target.value)}>{patients.map((p) => <option key={p.id} value={p.id}>{p.name} · {p.mrn}</option>)}</select></Field>
        )}
        <Field label="Test"><select className={inputCls} value={test} onChange={(e) => setTest(e.target.value)}>{labTests.map((t) => <option key={t}>{t}</option>)}</select></Field>
        <Field label="Priority"><Choice value={priority} onChange={setPriority} options={["Routine", "Urgent", "STAT"] as const} /></Field>
      </div>
    </ResponsiveSheet>
  );
}
