import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock, FlaskConical, Plus, XCircle } from "lucide-react";
import { toast } from "sonner";
import { Avatar, Btn, DataList, Field, inputCls, Kpi, PageHeader, Pills, Row, SearchBox, Status } from "@/components/mc/kit";
import { ResponsiveSheet } from "@/components/mc/sheet";
import { LabOrderSheet } from "@/components/mc/forms";
import { labOrders as seed, patients, type LabOrder } from "@/lib/mock";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/app/lab")({
  head: () => pageHead("Laboratory", "Lab orders from request to verified result."),
  component: Lab,
});

type F = "All" | LabOrder["status"];
function Lab() {
  const [rows, setRows] = useState(seed);
  const [f, setF] = useState<F>("All");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState<LabOrder | null>(null);
  const [result, setResult] = useState("");
  const shown = rows.filter((r) => (f === "All" || r.status === f) && `${r.patient} ${r.test} ${r.id}`.toLowerCase().includes(q.toLowerCase()));
  const update = (o: LabOrder, patch: Partial<LabOrder>, msg: string) => { setRows((r) => r.map((x) => (x.id === o.id ? { ...x, ...patch } : x))); setSel(null); setResult(""); toast.success(msg, { description: `${o.test} · ${o.patient}` }); };
  return (
    <>
      <PageHeader title="Laboratory" icon={FlaskConical} subtitle="Orders, samples and results" actions={<Btn onClick={() => setOpen(true)}><Plus /> <span className="hidden sm:inline">New order</span></Btn>} />
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <Kpi label="To do" value={String(rows.filter((r) => r.status === "To Do").length)} icon={Clock} tone="muted" />
        <Kpi label="In progress" value={String(rows.filter((r) => r.status === "In progress" || r.status === "Waiting").length)} icon={FlaskConical} />
        <Kpi label="Completed today" value={String(rows.filter((r) => r.status === "Done").length)} icon={CheckCircle2} tone="success" />
        <Kpi label="Failed / recollect" value={String(rows.filter((r) => r.status === "Failed").length)} icon={XCircle} tone="danger" />
      </div>
      <div className="mt-5 mb-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Pills value={f} onChange={setF} options={(["All", "To Do", "Waiting", "In progress", "Done", "Failed"] as F[]).map((s) => ({ value: s, label: s, count: s === "All" ? rows.length : rows.filter((r) => r.status === s).length }))} />
        <SearchBox value={q} onChange={setQ} placeholder="Search orders" className="lg:w-72" />
      </div>
      <DataList rows={shown} onRow={setSel} empty="No orders in this stage"
        cols={[{ key: "id", header: "Order", cell: (o) => <span className="font-mono text-xs text-muted-foreground">{o.id}</span> }, { key: "p", header: "Patient", cell: (o) => <div className="flex items-center gap-2"><Avatar name={o.patient} className="size-8" /><span className="font-semibold">{o.patient}</span></div> }, { key: "t", header: "Test", cell: (o) => o.test }, { key: "pr", header: "Priority", cell: (o) => <Status s={o.priority} /> }, { key: "by", header: "Ordered by", cell: (o) => <span className="text-muted-foreground">{o.by} · {o.ordered}</span> }, { key: "s", header: "Stage", cell: (o) => <Status s={o.status} /> }]}
        mobile={(o) => <Row left={<><div className="truncate text-sm font-semibold">{o.test}</div><div className="truncate text-xs text-muted-foreground">{o.patient} · {o.priority} · {o.ordered}</div></>} right={<Status s={o.status} />} />} />
      <ResponsiveSheet open={!!sel} onOpenChange={(o) => { if (!o) { setSel(null); setResult(""); } }} title={sel?.test ?? ""} description={sel ? `${sel.id} · ${sel.patient} · ${sel.by}` : ""}
        footer={sel && (sel.status === "Done" ? <Btn variant="outline" onClick={() => setSel(null)}>Close</Btn> : sel.status === "To Do" || sel.status === "Failed" ? <Btn onClick={() => update(sel, { status: "In progress" }, "Sample collected")}>Collect sample</Btn> : <><Btn variant="outline" onClick={() => update(sel, { status: "Failed" }, "Marked for recollection")}>Reject sample</Btn><Btn onClick={() => { if (!result.trim()) { toast.error("Enter the result first"); return; } update(sel, { status: "Done", result }, "Result verified & sent"); }}>Verify result</Btn></>)}>
        {sel && (
          <div className="space-y-4">
            <div className="flex items-center gap-2"><Status s={sel.priority} /><Status s={sel.status} /></div>
            {sel.result && <div className="rounded-2xl bg-success-soft p-4 text-sm font-semibold text-success">{sel.result}</div>}
            {(sel.status === "In progress" || sel.status === "Waiting") && <Field label="Result"><textarea rows={4} className={`${inputCls} h-auto py-2.5`} value={result} onChange={(e) => setResult(e.target.value)} placeholder="Values, units, reference range, comments" /></Field>}
            <p className="text-xs text-muted-foreground">Patient phone: {patients.find((p) => p.id === sel.patientId)?.phone}</p>
          </div>
        )}
      </ResponsiveSheet>
      <LabOrderSheet open={open} onOpenChange={setOpen} onSave={(o) => { const p = patients.find((x) => x.id === o.patientId); setRows((r) => [{ id: `LB-${2048 + r.length}`, patient: p?.name ?? "", patientId: o.patientId, test: o.test, priority: o.priority, status: "To Do", ordered: "Now", by: "Kemi Adebayo" }, ...r]); }} />
    </>
  );
}
