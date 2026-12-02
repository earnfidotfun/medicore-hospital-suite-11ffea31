import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Building2, Plus } from "lucide-react";
import { toast } from "sonner";
import { Avatar, Btn, DataList, Field, inputCls, PageHeader, Pills, Row, SearchBox, Status } from "@/components/mc/kit";
import { ResponsiveSheet } from "@/components/mc/sheet";
import { nairaShort, tenants as seed, type Tenant } from "@/lib/mock";
import { pageHead } from "@/lib/head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/platform/hospitals/")({
  head: () => pageHead("Hospitals", "Every hospital tenant on Medicore."),
  component: Hospitals,
});

type F = "All" | Tenant["status"];
function Hospitals() {
  const navigate = useNavigate();
  const [rows, setRows] = useState(seed);
  const [f, setF] = useState<F>("All");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", city: "", plan: "Starter" as Tenant["plan"] });
  const shown = rows.filter((t) => (f === "All" || t.status === f) && `${t.name} ${t.city}`.toLowerCase().includes(q.toLowerCase()));
  const health = (n: number) => <span className="flex items-center gap-2"><span className="h-1.5 w-14 overflow-hidden rounded-full bg-muted"><span className={cn("block h-full rounded-full", n > 85 ? "bg-success" : n > 60 ? "bg-warning" : "bg-destructive")} style={{ width: `${n}%` }} /></span><span className="text-xs tabular-nums">{n}</span></span>;
  return (
    <>
      <PageHeader title="Hospitals" icon={Building2} subtitle={`${rows.length} tenants`} actions={<Btn onClick={() => setOpen(true)}><Plus /> <span className="hidden sm:inline">Onboard hospital</span></Btn>} />
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SearchBox value={q} onChange={setQ} placeholder="Search hospitals" className="lg:w-80" />
        <Pills value={f} onChange={setF} options={(["All", "Active", "Trial", "Past due", "Suspended"] as F[]).map((s) => ({ value: s, label: s, count: s === "All" ? rows.length : rows.filter((t) => t.status === s).length }))} />
      </div>
      <DataList rows={shown} onRow={(t) => navigate({ to: "/platform/hospitals/$id", params: { id: t.id } })}
        cols={[{ key: "n", header: "Hospital", cell: (t) => <div className="flex items-center gap-3"><Avatar name={t.name} /><div><div className="font-semibold">{t.name}</div><div className="text-xs text-muted-foreground">{t.city} · since {t.joined}</div></div></div> }, { key: "p", header: "Plan", cell: (t) => t.plan }, { key: "b", header: "Beds / staff", cell: (t) => <span className="text-muted-foreground">{t.beds} / {t.staff}</span> }, { key: "h", header: "Health", cell: (t) => health(t.health) }, { key: "s", header: "Status", cell: (t) => <Status s={t.status} /> }, { key: "m", header: "MRR", className: "text-right", cell: (t) => <span className="font-semibold">{nairaShort(t.mrr)}</span> }]}
        mobile={(t) => <Row left={<div className="flex items-center gap-3"><Avatar name={t.name} /><div className="min-w-0"><div className="truncate text-sm font-semibold">{t.name}</div><div className="text-xs text-muted-foreground">{t.plan} · {nairaShort(t.mrr)}/mo</div></div></div>} right={<Status s={t.status} />} />} />
      <ResponsiveSheet open={open} onOpenChange={setOpen} title="Onboard hospital" description="Starts a 14-day trial and emails the admin an invite."
        footer={<><Btn variant="outline" onClick={() => setOpen(false)}>Cancel</Btn><Btn onClick={() => { if (!form.name) { toast.error("Hospital name is required"); return; } setRows((r) => [{ id: `h${Date.now()}`, name: form.name, city: form.city || "—", plan: form.plan, status: "Trial", beds: 0, staff: 1, mrr: 0, joined: "Dec 2026", health: 100 }, ...r]); toast.success(`${form.name} onboarded`); setForm({ name: "", city: "", plan: "Starter" }); setOpen(false); }}>Create tenant</Btn></>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Hospital name" className="sm:col-span-2"><input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
          <Field label="City"><input className={inputCls} value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></Field>
          <Field label="Plan"><select className={inputCls} value={form.plan} onChange={(e) => setForm({ ...form, plan: e.target.value as Tenant["plan"] })}><option>Starter</option><option>Growth</option><option>Enterprise</option></select></Field>
          <Field label="Admin email" className="sm:col-span-2"><input className={inputCls} type="email" placeholder="admin@hospital.com" /></Field>
        </div>
      </ResponsiveSheet>
    </>
  );
}
