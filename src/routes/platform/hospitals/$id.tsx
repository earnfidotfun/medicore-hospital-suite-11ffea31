import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, BedDouble, CreditCard, HeartPulse, Users } from "lucide-react";
import { toast } from "sonner";
import { Avatar, Btn, Card, Kpi, Row, Status } from "@/components/mc/kit";
import { ResponsiveSheet } from "@/components/mc/sheet";
import { AreaTrend } from "@/components/mc/charts";
import { nairaShort, plans, tenants, type Tenant } from "@/lib/mock";
import { pageHead } from "@/lib/head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/platform/hospitals/$id")({
  loader: ({ params }) => {
    const t = tenants.find((x) => x.id === params.id);
    if (!t) throw notFound();
    return t;
  },
  head: ({ loaderData }) => (loaderData ? pageHead(loaderData.name, `Tenant details for ${loaderData.name}`) : { meta: [{ title: "Hospital · Medicore" }, { name: "robots", content: "noindex" }] }),
  notFoundComponent: () => <div className="py-20 text-center"><p className="text-lg font-semibold">Hospital not found</p><Link to="/platform/hospitals" className="mt-3 inline-block text-primary">Back</Link></div>,
  component: HospitalDetail,
});

function HospitalDetail() {
  const initial = Route.useLoaderData();
  const [t, setT] = useState<Tenant>(initial);
  const [planOpen, setPlanOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const usage = [{ m: "Jul", v: 3.1 }, { m: "Aug", v: 3.4 }, { m: "Sep", v: 3.9 }, { m: "Oct", v: 4.2 }, { m: "Nov", v: 4.6 }, { m: "Dec", v: 5.1 }];
  return (
    <>
      <Link to="/platform/hospitals" className="press mb-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Hospitals</Link>
      <section className="mb-4 flex flex-col gap-4 rounded-3xl border border-border/70 bg-card p-5 shadow-(--shadow-soft) md:flex-row md:items-center md:p-6">
        <Avatar name={t.name} className="size-14 text-base" />
        <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h1 className="truncate text-2xl font-extrabold">{t.name}</h1><Status s={t.status} /></div><p className="mt-1 text-sm text-muted-foreground">{t.city} · {t.plan} plan · customer since {t.joined}</p></div>
        <div className="flex gap-2">
          <Btn variant="outline" onClick={() => setPlanOpen(true)}>Change plan</Btn>
          <Btn variant={t.status === "Suspended" ? "primary" : "danger"} onClick={() => setConfirm(true)}>{t.status === "Suspended" ? "Reactivate" : "Suspend"}</Btn>
        </div>
      </section>
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <Kpi label="MRR" value={nairaShort(t.mrr)} icon={CreditCard} tone="success" />
        <Kpi label="Staff seats" value={String(t.staff)} icon={Users} />
        <Kpi label="Beds" value={String(t.beds)} icon={BedDouble} tone="info" />
        <Kpi label="Health score" value={`${t.health}/100`} icon={HeartPulse} tone={t.health > 85 ? "success" : "warning"} />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card title="Monthly patient records (k)" className="xl:col-span-2"><AreaTrend data={usage} x="m" series={[{ key: "v", color: "var(--chart-1)", label: "Records" }]} height={220} /></Card>
        <Card title="Invoices">{["Dec 2026", "Nov 2026", "Oct 2026"].map((m, i) => <div key={m} className="border-b border-border/60 py-2.5 last:border-0"><Row left={<><div className="text-sm font-medium">{m}</div><div className="text-xs text-muted-foreground">{nairaShort(t.mrr)}</div></>} right={<Status s={i === 0 && t.status === "Past due" ? "Past due" : "Paid"} />} /></div>)}</Card>
      </div>
      <ResponsiveSheet open={planOpen} onOpenChange={setPlanOpen} title="Change plan">
        <div className="space-y-2.5">
          {plans.map((p) => (
            <button key={p.id} onClick={() => { setT({ ...t, plan: p.name as Tenant["plan"], mrr: p.price }); setPlanOpen(false); toast.success(`Moved to ${p.name}`, { description: "Prorated on the next invoice." }); }} className={cn("press flex w-full items-center justify-between rounded-2xl border p-4 text-left", t.plan === p.name ? "border-primary bg-brand-soft" : "border-border hover:bg-muted")}>
              <span><span className="block font-semibold">{p.name}</span><span className="text-xs text-muted-foreground">{p.features[0]}</span></span>
              <span className="font-bold">{nairaShort(p.price)}/mo</span>
            </button>
          ))}
        </div>
      </ResponsiveSheet>
      <ResponsiveSheet open={confirm} onOpenChange={setConfirm} title={t.status === "Suspended" ? "Reactivate hospital?" : "Suspend hospital?"} description={t.status === "Suspended" ? "Staff regain access immediately." : "Staff lose access; patient data is kept safe."}
        footer={<><Btn variant="outline" onClick={() => setConfirm(false)}>Cancel</Btn><Btn variant={t.status === "Suspended" ? "primary" : "danger"} onClick={() => { const s = t.status === "Suspended" ? "Active" : "Suspended"; setT({ ...t, status: s }); setConfirm(false); toast.success(`${t.name} ${s.toLowerCase()}`); }}>Confirm</Btn></>}>
        <p className="text-sm text-muted-foreground">This is logged in the platform audit trail.</p>
      </ResponsiveSheet>
    </>
  );
}
