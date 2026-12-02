import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Activity, ArrowLeft, CalendarPlus, FlaskConical, HeartPulse, Phone, Pill, Plus, Thermometer, Video, Droplet } from "lucide-react";
import { toast } from "sonner";
import { Avatar, Btn, Card, DataList, Field, inputCls, Pills, Row, Status } from "@/components/mc/kit";
import { Lines } from "@/components/mc/charts";
import { ResponsiveSheet } from "@/components/mc/sheet";
import { BookAppointmentSheet, LabOrderSheet } from "@/components/mc/forms";
import { appointments, labOrders, naira, patients, prescriptions, transactions, vitalsTrend } from "@/lib/mock";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/app/patients/$id")({
  loader: ({ params }) => {
    const p = patients.find((x) => x.id === params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => (loaderData ? pageHead(loaderData.name, `Patient record ${loaderData.mrn}`) : { meta: [{ title: "Patient · Medicore" }, { name: "robots", content: "noindex" }] }),
  notFoundComponent: () => <div className="py-20 text-center"><p className="text-lg font-semibold">Patient not found</p><Link to="/app/patients" className="mt-3 inline-block text-primary">Back to patients</Link></div>,
  component: PatientDetail,
});

type Tab = "Overview" | "Clinical" | "Labs" | "Prescriptions" | "Billing";
function PatientDetail() {
  const p = Route.useLoaderData();
  const [tab, setTab] = useState<Tab>("Overview");
  const [sheet, setSheet] = useState<null | "note" | "vitals" | "appt" | "lab">(null);
  const [notes, setNotes] = useState([
    { id: "n1", by: p.doctor, when: "Today 08:40", kind: "Clinical note", text: "Patient comfortable overnight. Continue current plan, review labs at noon." },
    { id: "n2", by: "Nurse Amaka", when: "Yesterday 21:10", kind: "Nursing note", text: "Vitals stable. Tolerating oral intake. No complaints of pain." },
  ]);
  const [draft, setDraft] = useState("");
  const labs = labOrders.filter((l) => l.patientId === p.id);
  const rx = prescriptions.filter((r) => r.patientId === p.id);
  const appts = appointments.filter((a) => a.patientId === p.id);
  const vitals = [
    { label: "Blood pressure", value: "128/82", unit: "mmHg", icon: HeartPulse },
    { label: "Heart rate", value: "74", unit: "bpm", icon: Activity },
    { label: "Temperature", value: "36.6", unit: "°C", icon: Thermometer },
    { label: "SpO₂", value: "98", unit: "%", icon: Droplet },
  ];
  return (
    <>
      <Link to="/app/patients" className="press mb-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Patients</Link>

      <section className="relative overflow-hidden rounded-3xl border border-border/70 bg-card p-5 shadow-(--shadow-soft) md:p-6">
        <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-primary/10 blur-2xl" />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-center">
          <Avatar name={p.name} className="size-16 text-lg" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2"><h1 className="truncate text-2xl font-extrabold">{p.name}</h1><Status s={p.status} /></div>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted-foreground">
              <span>{p.mrn}</span><span>{p.age} yrs · {p.sex}</span><span>Blood {p.blood}</span><span>{p.ward ?? "Outpatient"}</span><span>{p.doctor}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {p.allergies.map((a) => <span key={a} className="rounded-full bg-danger-soft px-2.5 py-1 text-[11.5px] font-semibold text-destructive">⚠ {a}</span>)}
              {p.conditions.map((c) => <span key={c} className="rounded-full bg-brand-soft px-2.5 py-1 text-[11.5px] font-semibold text-primary">{c}</span>)}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2 md:flex">
            <Btn variant="soft" size="icon" aria-label="Call" onClick={() => toast(`Calling ${p.phone}`)}><Phone /></Btn>
            <Btn variant="soft" size="icon" aria-label="Televisit" onClick={() => toast.success("Televisit room created", { description: "Link sent to patient by SMS." })}><Video /></Btn>
            <Btn variant="soft" size="icon" aria-label="Book" onClick={() => setSheet("appt")}><CalendarPlus /></Btn>
            <Btn variant="soft" size="icon" aria-label="Lab order" onClick={() => setSheet("lab")}><FlaskConical /></Btn>
          </div>
        </div>
      </section>

      <div className="sticky top-14 z-10 -mx-4 mt-4 bg-background/80 px-4 py-2 backdrop-blur md:static md:mx-0 md:bg-transparent md:px-0 md:backdrop-blur-none">
        <Pills value={tab} onChange={setTab} options={(["Overview", "Clinical", "Labs", "Prescriptions", "Billing"] as Tab[]).map((t) => ({ value: t, label: t }))} />
      </div>

      <div key={tab} className="animate-rise mt-3">
        {tab === "Overview" && (
          <div className="grid gap-4 xl:grid-cols-3">
            <div className="grid grid-cols-2 gap-3 xl:col-span-3 xl:grid-cols-4">
              {vitals.map((v) => (
                <div key={v.label} className="rounded-2xl border border-border/70 bg-card p-4 shadow-(--shadow-soft)">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground"><v.icon className="size-4 text-primary" />{v.label}</div>
                  <div className="mt-2 font-display text-2xl font-extrabold">{v.value}<span className="ml-1 text-sm font-medium text-muted-foreground">{v.unit}</span></div>
                </div>
              ))}
            </div>
            <Card title="Vitals trend" className="xl:col-span-2" action={<Btn size="sm" variant="soft" onClick={() => setSheet("vitals")}><Plus /> Record</Btn>}>
              <Lines data={vitalsTrend} x="t" series={[{ key: "sys", color: "var(--chart-1)", label: "Systolic" }, { key: "dia", color: "var(--chart-2)", label: "Diastolic" }, { key: "hr", color: "var(--chart-3)", label: "Heart rate" }]} />
            </Card>
            <Card title="Upcoming">
              {appts.length ? appts.map((a) => <div key={a.id} className="mb-3 rounded-xl bg-surface p-3 last:mb-0"><Row left={<><div className="text-sm font-semibold">{a.type}</div><div className="text-xs text-muted-foreground">{a.date} {a.time} · {a.doctor}</div></>} right={<Status s={a.status} />} /></div>) : <p className="text-sm text-muted-foreground">No upcoming visits.</p>}
              <Btn variant="outline" size="sm" className="mt-3 w-full" onClick={() => setSheet("appt")}><CalendarPlus /> Book visit</Btn>
            </Card>
          </div>
        )}
        {tab === "Clinical" && (
          <div className="grid gap-4 xl:grid-cols-3">
            <Card title="Add note" className="xl:order-2">
              <textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={5} placeholder="Findings, plan, follow-up…" className={`${inputCls} h-auto py-2.5`} />
              <Btn className="mt-3 w-full" onClick={() => { if (!draft.trim()) return; setNotes((n) => [{ id: `n${Date.now()}`, by: "Kemi Adebayo", when: "Just now", kind: "Clinical note", text: draft.trim() }, ...n]); setDraft(""); toast.success("Note saved to chart"); }}>Save note</Btn>
            </Card>
            <div className="space-y-3 xl:col-span-2">
              {notes.map((n) => (
                <div key={n.id} className="animate-rise rounded-2xl border border-border/70 bg-card p-4 shadow-(--shadow-soft)">
                  <Row left={<div className="flex items-center gap-2"><Avatar name={n.by} className="size-7 text-[10px]" /><span className="text-sm font-semibold">{n.by}</span><span className="text-xs text-muted-foreground">· {n.kind}</span></div>} right={<span className="text-xs text-muted-foreground">{n.when}</span>} />
                  <p className="mt-2 text-sm leading-relaxed">{n.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {tab === "Labs" && (
          <DataList rows={labs} empty="No lab orders yet"
            cols={[{ key: "t", header: "Test", cell: (l) => <span className="font-semibold">{l.test}</span> }, { key: "p", header: "Priority", cell: (l) => <Status s={l.priority} /> }, { key: "o", header: "Ordered", cell: (l) => l.ordered }, { key: "r", header: "Result", cell: (l) => <span className="text-muted-foreground">{l.result ?? "Pending"}</span> }, { key: "s", header: "Status", cell: (l) => <Status s={l.status} /> }]}
            mobile={(l) => <Row left={<><div className="text-sm font-semibold">{l.test}</div><div className="text-xs text-muted-foreground">{l.result ?? `Ordered ${l.ordered}`}</div></>} right={<Status s={l.status} />} />} />
        )}
        {tab === "Prescriptions" && (
          <DataList rows={rx} empty="No prescriptions yet"
            cols={[{ key: "d", header: "Drug", cell: (r) => <span className="font-semibold">{r.drug}</span> }, { key: "do", header: "Dose", cell: (r) => r.dose }, { key: "q", header: "Qty", cell: (r) => r.qty }, { key: "s", header: "Status", cell: (r) => <Status s={r.status} /> }]}
            mobile={(r) => <Row left={<><div className="flex items-center gap-2 text-sm font-semibold"><Pill className="size-4 text-primary" />{r.drug}</div><div className="text-xs text-muted-foreground">{r.dose}</div></>} right={<Status s={r.status} />} />} />
        )}
        {tab === "Billing" && (
          <div className="grid gap-4 xl:grid-cols-3">
            <Card title="Outstanding balance"><div className="font-display text-3xl font-extrabold">{naira(p.balance)}</div><Btn className="mt-4 w-full" disabled={!p.balance} onClick={() => toast.success("Payment link sent", { description: p.phone })}>Send payment link</Btn></Card>
            <Card title="Recent charges" className="xl:col-span-2">{transactions.filter((t) => t.kind === "Income").slice(0, 4).map((t) => <div key={t.id} className="border-b border-border/60 py-2.5 last:border-0"><Row left={<><div className="text-sm font-medium">{t.category}</div><div className="text-xs text-muted-foreground">{t.date} · {t.method}</div></>} right={<span className="font-semibold">{naira(t.amount)}</span>} /></div>)}</Card>
          </div>
        )}
      </div>

      <ResponsiveSheet open={sheet === "vitals"} onOpenChange={(o) => setSheet(o ? "vitals" : null)} title="Record vitals" footer={<><Btn variant="outline" onClick={() => setSheet(null)}>Cancel</Btn><Btn onClick={() => { setSheet(null); toast.success("Vitals recorded"); }}>Save</Btn></>}>
        <div className="grid grid-cols-2 gap-4">
          {["Systolic", "Diastolic", "Heart rate", "Temp (°C)", "SpO₂ (%)", "Resp. rate"].map((l) => <Field key={l} label={l}><input className={inputCls} inputMode="decimal" /></Field>)}
        </div>
      </ResponsiveSheet>
      <BookAppointmentSheet open={sheet === "appt"} onOpenChange={(o) => setSheet(o ? "appt" : null)} />
      <LabOrderSheet open={sheet === "lab"} onOpenChange={(o) => setSheet(o ? "lab" : null)} patientId={p.id} />
    </>
  );
}
