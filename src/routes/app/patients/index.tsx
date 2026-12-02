import { useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { UserPlus, Users } from "lucide-react";
import { Avatar, Btn, DataList, PageHeader, Pills, Row, SearchBox, Status } from "@/components/mc/kit";
import { NewPatientSheet } from "@/components/mc/forms";
import { naira, patients as seed, type Patient } from "@/lib/mock";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/app/patients/")({
  head: () => pageHead("Patients", "Search, register and open patient records."),
  component: Patients,
});

type F = "All" | Patient["status"];
function Patients() {
  const navigate = useNavigate();
  const [rows, setRows] = useState(seed);
  const [q, setQ] = useState("");
  const [f, setF] = useState<F>("All");
  const [open, setOpen] = useState(false);
  const shown = useMemo(() => rows.filter((p) => (f === "All" || p.status === f) && `${p.name} ${p.mrn} ${p.phone}`.toLowerCase().includes(q.toLowerCase())), [rows, q, f]);
  const count = (s: F) => (s === "All" ? rows.length : rows.filter((p) => p.status === s).length);
  return (
    <>
      <PageHeader title="Patients" icon={Users} subtitle={`${rows.length} records · Ikoyi branch`} actions={<Btn onClick={() => setOpen(true)}><UserPlus /> <span className="hidden sm:inline">Register</span></Btn>} />
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SearchBox value={q} onChange={setQ} placeholder="Name, MRN or phone" className="lg:w-80" />
        <Pills value={f} onChange={setF} options={(["All", "Admitted", "Critical", "Outpatient", "Discharged"] as F[]).map((s) => ({ value: s, label: s, count: count(s) }))} />
      </div>
      <DataList rows={shown} empty="No patients match that search" onRow={(p) => navigate({ to: "/app/patients/$id", params: { id: p.id } })}
        cols={[
          { key: "n", header: "Patient", cell: (p) => <div className="flex items-center gap-3"><Avatar name={p.name} /><div><div className="font-semibold text-accent-foreground">{p.name}</div><div className="text-xs text-muted-foreground">{p.mrn} · {p.age}y {p.sex[0]}</div></div></div> },
          { key: "ph", header: "Phone", cell: (p) => <span className="text-muted-foreground">{p.phone}</span> },
          { key: "d", header: "Doctor", cell: (p) => p.doctor },
          { key: "w", header: "Location", cell: (p) => <span className="text-muted-foreground">{p.ward ?? "—"}</span> },
          { key: "s", header: "Status", cell: (p) => <Status s={p.status} /> },
          { key: "b", header: "Balance", className: "text-right", cell: (p) => <span className={p.balance ? "font-semibold" : "text-muted-foreground"}>{p.balance ? naira(p.balance) : "Paid"}</span> },
        ]}
        mobile={(p) => <Row left={<div className="flex items-center gap-3"><Avatar name={p.name} /><div className="min-w-0"><div className="truncate text-sm font-semibold">{p.name}</div><div className="truncate text-xs text-muted-foreground">{p.mrn} · {p.ward ?? p.doctor}</div></div></div>} right={<Status s={p.status} />} />}
      />
      <NewPatientSheet open={open} onOpenChange={setOpen} onSave={(n) => setRows((r) => [{ id: `p${Date.now()}`, mrn: `MC-${10431 + r.length}`, name: n.name, age: n.age, sex: n.sex, phone: n.phone || "—", blood: "—", status: "Outpatient", doctor: "Unassigned", lastVisit: "Today", balance: 0, allergies: [], conditions: [] }, ...r])} />
    </>
  );
}
