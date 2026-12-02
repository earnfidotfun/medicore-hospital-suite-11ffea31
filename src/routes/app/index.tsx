import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BedDouble, CalendarPlus, FlaskConical, Receipt, UserPlus, Users, Wallet, ArrowRight, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { Avatar, Btn, Card, Kpi, Status } from "@/components/mc/kit";
import { Bars } from "@/components/mc/charts";
import { BookAppointmentSheet, LabOrderSheet, NewPatientSheet } from "@/components/mc/forms";
import { appointments, beds, labOrders, naira, weekly } from "@/lib/mock";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/app/")({
  head: () => pageHead("Dashboard", "Today at a glance: patients, beds, revenue and pending work."),
  component: Dashboard,
});

function Dashboard() {
  const [sheet, setSheet] = useState<null | "patient" | "appt" | "lab">(null);
  const occupied = beds.filter((b) => b.patient).length;
  const actions = [
    { label: "Register patient", icon: UserPlus, on: () => setSheet("patient") },
    { label: "Book appointment", icon: CalendarPlus, on: () => setSheet("appt") },
    { label: "Lab order", icon: FlaskConical, on: () => setSheet("lab") },
    { label: "Take payment", icon: Receipt, on: () => toast("Payment terminal ready", { description: "Tap card or scan QR on the cashier device." }) },
  ];
  return (
    <>
      <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-muted-foreground">Wednesday, 2 December</p>
          <h1 className="mt-0.5 truncate text-[1.7rem] font-extrabold md:text-[2rem]">Good morning, Kemi</h1>
        </div>
        <Btn className="hidden md:inline-flex" onClick={() => setSheet("patient")}><UserPlus /> Register patient</Btn>
      </div>

      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <Kpi label="Patients seen today" value="128" icon={Users} trend={{ v: "12%", up: true }} />
        <Kpi label={`Beds occupied · ${beds.length} total`} value={`${occupied}/${beds.length}`} icon={BedDouble} tone="info" />
        <Kpi label="Revenue today" value={naira(1842500)} icon={Wallet} tone="success" trend={{ v: "8%", up: true }} />
        <Kpi label="Labs pending" value={String(labOrders.filter((l) => l.status !== "Done").length)} icon={FlaskConical} tone="warning" />
      </div>

      <div className="no-scrollbar -mx-4 mt-5 flex gap-2.5 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-4 md:px-0">
        {actions.map((a) => (
          <button key={a.label} onClick={a.on} className="press lift flex min-w-[140px] items-center gap-3 rounded-2xl border border-border/70 bg-card p-3.5 text-left shadow-(--shadow-soft)">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground"><a.icon className="size-[18px]" /></span>
            <span className="text-[13px] font-semibold">{a.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-3">
        <Card title="Visits this week" className="xl:col-span-2" action={<Link to="/app/analytics" className="text-[13px] font-semibold text-primary">Analytics</Link>}>
          <Bars data={weekly} x="d" series={[{ key: "visits", color: "var(--chart-1)", label: "Visits" }, { key: "admissions", color: "var(--chart-2)", label: "Admissions" }]} />
        </Card>
        <Card title="Needs attention">
          <ul className="space-y-2.5">
            {[
              { t: "STAT renal panel for Tunde Bakare running 40 min", tone: "danger" },
              { t: "Ceftriaxone dose overdue · Bed A7", tone: "danger" },
              { t: "Furosemide 40mg out of stock", tone: "warning" },
              { t: "3 HMO claims awaiting approval", tone: "warning" },
            ].map((a) => (
              <li key={a.t} className="flex gap-3 rounded-xl bg-surface p-3">
                <AlertTriangle className={a.tone === "danger" ? "size-4 shrink-0 text-destructive" : "size-4 shrink-0 text-warning"} />
                <span className="text-[13px] leading-snug">{a.t}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card title="Today's queue" className="xl:col-span-2" pad={false} action={<Link to="/app/appointments" className="flex items-center gap-1 text-[13px] font-semibold text-primary">All <ArrowRight className="size-3.5" /></Link>}>
          <ul className="px-2 pb-2">
            {appointments.filter((a) => a.date === "Today").slice(0, 6).map((a) => (
              <li key={a.id}>
                <Link to="/app/patients/$id" params={{ id: a.patientId }} className="press grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-muted">
                  <Avatar name={a.patient} />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{a.patient}</span>
                    <span className="block truncate text-xs text-muted-foreground">{a.time} · {a.doctor} · {a.type}</span>
                  </span>
                  <Status s={a.status} />
                </Link>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Ward occupancy">
          {["Ward A", "Ward B", "ICU", "Paeds"].map((w) => {
            const ws = beds.filter((b) => b.ward === w);
            const occ = ws.filter((b) => b.patient).length;
            const pct = Math.round((occ / ws.length) * 100);
            return (
              <div key={w} className="mb-4 last:mb-0">
                <div className="mb-1.5 flex justify-between text-[13px]"><span className="font-semibold">{w}</span><span className="text-muted-foreground">{occ}/{ws.length} beds</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all duration-700" style={{ width: `${pct}%` }} /></div>
              </div>
            );
          })}
        </Card>
      </div>

      <NewPatientSheet open={sheet === "patient"} onOpenChange={(o) => setSheet(o ? "patient" : null)} />
      <BookAppointmentSheet open={sheet === "appt"} onOpenChange={(o) => setSheet(o ? "appt" : null)} />
      <LabOrderSheet open={sheet === "lab"} onOpenChange={(o) => setSheet(o ? "lab" : null)} />
    </>
  );
}
