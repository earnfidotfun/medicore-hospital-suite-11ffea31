import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, CalendarPlus, LayoutList, Columns3 } from "lucide-react";
import { toast } from "sonner";
import { Avatar, Btn, DataList, PageHeader, Pills, Row, Status } from "@/components/mc/kit";
import { ResponsiveSheet } from "@/components/mc/sheet";
import { BookAppointmentSheet } from "@/components/mc/forms";
import { appointments as seed, patients, type Appointment } from "@/lib/mock";
import { pageHead } from "@/lib/head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/appointments")({
  head: () => pageHead("Appointments", "Today's schedule, check-ins and bookings."),
  component: Appointments,
});

const flow: Appointment["status"][] = ["Booked", "Checked in", "Waiting", "In consult", "Done"];
function Appointments() {
  const [rows, setRows] = useState(seed);
  const [day, setDay] = useState<"Today" | "Tomorrow">("Today");
  const [view, setView] = useState<"list" | "board">("board");
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState<Appointment | null>(null);
  const shown = rows.filter((a) => a.date === day);
  const advance = (a: Appointment) => {
    const i = flow.indexOf(a.status);
    const next = flow[Math.min(i + 1, flow.length - 1)] ?? "Done";
    setRows((r) => r.map((x) => (x.id === a.id ? { ...x, status: next } : x)));
    setSel(null);
    toast.success(`${a.patient} · ${next}`);
  };
  const nextLabel = (s: Appointment["status"]) => ({ Booked: "Check in", "Checked in": "Send to waiting", Waiting: "Start consult", "In consult": "Complete visit" } as Record<string, string>)[s];
  return (
    <>
      <PageHeader title="Appointments" icon={CalendarDays} subtitle={`${shown.length} visits · ${day.toLowerCase()}`} actions={<Btn onClick={() => setOpen(true)}><CalendarPlus /> <span className="hidden sm:inline">Book</span></Btn>} />
      <div className="mb-4 flex items-center justify-between gap-3">
        <Pills value={day} onChange={setDay} options={[{ value: "Today", label: "Today" }, { value: "Tomorrow", label: "Tomorrow" }]} />
        <div className="hidden gap-1 rounded-xl bg-surface p-1 md:flex">
          {([["board", Columns3], ["list", LayoutList]] as const).map(([v, I]) => (
            <button key={v} onClick={() => setView(v)} aria-label={v} className={cn("press grid size-8 place-items-center rounded-lg", view === v ? "bg-card text-primary shadow-(--shadow-soft)" : "text-muted-foreground")}><I className="size-4" /></button>
          ))}
        </div>
      </div>
      {view === "board" ? (
        <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-5 md:px-0">
          {flow.map((col) => {
            const items = shown.filter((a) => a.status === col);
            return (
              <div key={col} className="w-[78vw] shrink-0 snap-start rounded-2xl bg-surface p-2.5 md:w-auto">
                <div className="mb-2 flex items-center justify-between px-1.5"><Status s={col} /><span className="text-xs font-semibold text-muted-foreground">{items.length}</span></div>
                <div className="space-y-2">
                  {items.map((a) => (
                    <button key={a.id} onClick={() => setSel(a)} className="press lift w-full rounded-xl border border-border/60 bg-card p-3 text-left shadow-(--shadow-soft)">
                      <div className="flex items-center gap-2"><Avatar name={a.patient} className="size-7 text-[10px]" /><span className="truncate text-[13px] font-semibold">{a.patient}</span></div>
                      <div className="mt-2 text-xs text-muted-foreground">{a.time} · {a.doctor}</div>
                      <div className="mt-1 text-[11px] font-semibold text-primary">{a.type}</div>
                    </button>
                  ))}
                  {!items.length && <div className="rounded-xl border border-dashed border-border py-6 text-center text-xs text-muted-foreground">Empty</div>}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <DataList rows={shown} onRow={setSel}
          cols={[{ key: "t", header: "Time", cell: (a) => <span className="font-semibold tabular-nums">{a.time}</span> }, { key: "p", header: "Patient", cell: (a) => <div className="flex items-center gap-2"><Avatar name={a.patient} className="size-8" />{a.patient}</div> }, { key: "d", header: "Clinician", cell: (a) => a.doctor }, { key: "dp", header: "Department", cell: (a) => a.dept }, { key: "ty", header: "Type", cell: (a) => a.type }, { key: "s", header: "Status", cell: (a) => <Status s={a.status} /> }]}
          mobile={(a) => <Row left={<><div className="text-sm font-semibold">{a.time} · {a.patient}</div><div className="text-xs text-muted-foreground">{a.doctor} · {a.type}</div></>} right={<Status s={a.status} />} />} />
      )}
      <ResponsiveSheet open={!!sel} onOpenChange={(o) => !o && setSel(null)} title={sel?.patient ?? ""} description={sel ? `${sel.time} · ${sel.doctor} · ${sel.dept}` : ""}
        footer={sel && nextLabel(sel.status) ? <><Btn variant="outline" onClick={() => { setRows((r) => r.map((x) => (x.id === sel.id ? { ...x, status: "No-show" } : x))); setSel(null); toast("Marked as no-show"); }}>No-show</Btn><Btn onClick={() => advance(sel)}>{nextLabel(sel.status)}</Btn></> : <Btn variant="outline" onClick={() => setSel(null)}>Close</Btn>}>
        {sel && (
          <div className="space-y-4">
            <div className="flex items-center gap-1">
              {flow.map((s, i) => <div key={s} className={cn("h-1.5 flex-1 rounded-full transition-colors duration-500", i <= flow.indexOf(sel.status) ? "bg-primary" : "bg-muted")} />)}
            </div>
            <Row left={<span className="text-sm text-muted-foreground">Status</span>} right={<Status s={sel.status} />} />
            <Row left={<span className="text-sm text-muted-foreground">Visit type</span>} right={<span className="text-sm font-semibold">{sel.type}</span>} />
            <Row left={<span className="text-sm text-muted-foreground">Phone</span>} right={<span className="text-sm">{patients.find((p) => p.id === sel.patientId)?.phone}</span>} />
          </div>
        )}
      </ResponsiveSheet>
      <BookAppointmentSheet open={open} onOpenChange={setOpen} onSave={(a) => { const p = patients.find((x) => x.id === a.patientId); setRows((r) => [...r, { id: `a${Date.now()}`, patient: p?.name ?? "", patientId: a.patientId, time: a.time, date: day, doctor: a.doctor, dept: a.dept, type: a.type === "Televisit" ? "Televisit" : "Consultation", status: "Booked" }]); }} />
    </>
  );
}
