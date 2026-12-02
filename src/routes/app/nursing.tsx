import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BedDouble, Check, Droplets, HeartPulse, Pill, Plus } from "lucide-react";
import { toast } from "sonner";
import { Btn, Card, DataList, Field, inputCls, Kpi, PageHeader, Pills, Row, Status } from "@/components/mc/kit";
import { Bars } from "@/components/mc/charts";
import { ResponsiveSheet } from "@/components/mc/sheet";
import { beds, fluidBalance, medRounds, type Bed, type MedDose } from "@/lib/mock";
import { pageHead } from "@/lib/head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/nursing")({
  head: () => pageHead("Nursing", "Ward board, medication rounds and fluid balance."),
  component: Nursing,
});

type Tab = "Ward board" | "Drug chart" | "Fluid balance";
function Nursing() {
  const [tab, setTab] = useState<Tab>("Ward board");
  const [doses, setDoses] = useState(medRounds);
  const [bed, setBed] = useState<Bed | null>(null);
  const [dose, setDose] = useState<MedDose | null>(null);
  const [fluid, setFluid] = useState(false);
  const occ = beds.filter((b) => b.patient).length;
  const give = (d: MedDose, status: MedDose["status"]) => { setDoses((x) => x.map((y) => (y.id === d.id ? { ...y, status } : y))); setDose(null); toast.success(`${d.drug} · ${status}`, { description: `${d.patient}, bed ${d.bed}` }); };
  return (
    <>
      <PageHeader title="Nursing" icon={HeartPulse} subtitle="Morning shift · Nurse Amaka in charge" />
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <Kpi label="Beds occupied" value={`${occ}/${beds.length}`} icon={BedDouble} />
        <Kpi label="Doses due now" value={String(doses.filter((d) => d.status === "Due").length)} icon={Pill} tone="warning" />
        <Kpi label="Overdue doses" value={String(doses.filter((d) => d.status === "Overdue").length)} icon={Pill} tone="danger" />
        <Kpi label="High NEWS score" value={String(beds.filter((b) => (b.news ?? 0) >= 5).length)} icon={HeartPulse} tone="info" />
      </div>
      <Pills value={tab} onChange={setTab} className="my-5" options={(["Ward board", "Drug chart", "Fluid balance"] as Tab[]).map((t) => ({ value: t, label: t }))} />
      <div key={tab} className="animate-rise">
        {tab === "Ward board" && (
          <div className="space-y-5">
            {["Ward A", "Ward B", "ICU", "Paeds"].map((w) => (
              <div key={w}>
                <div className="mb-2 text-[12px] font-bold tracking-wider text-muted-foreground uppercase">{w}</div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
                  {beds.filter((b) => b.ward === w).map((b) => (
                    <button key={b.id} onClick={() => b.patient && setBed(b)} className={cn("press lift relative rounded-2xl border p-4 text-left", b.patient ? "border-border/70 bg-card shadow-(--shadow-soft)" : "border-dashed border-border bg-transparent")}>
                      {b.acuity && <span className={cn("absolute top-0 right-4 left-4 h-1 rounded-b-full", b.acuity === "Critical" ? "bg-destructive" : b.acuity === "Watch" ? "bg-warning" : "bg-success")} />}
                      <div className="font-display text-lg font-extrabold">{b.label}</div>
                      {b.patient ? <><div className="mt-1 truncate text-[13px] font-semibold">{b.patient}</div><div className="mt-2 flex items-center justify-between"><Status s={b.acuity ?? "Stable"} /><span className="text-xs text-muted-foreground">NEWS {b.news}</span></div></> : <div className="mt-1 text-[13px] text-muted-foreground">Available</div>}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === "Drug chart" && (
          <DataList rows={doses} onRow={setDose}
            cols={[{ key: "due", header: "Due", cell: (d) => <span className="font-semibold tabular-nums">{d.due}</span> }, { key: "p", header: "Patient", cell: (d) => d.patient }, { key: "b", header: "Bed", cell: (d) => d.bed }, { key: "dr", header: "Medication", cell: (d) => <span className="font-medium">{d.drug}</span> }, { key: "r", header: "Route", cell: (d) => d.route }, { key: "s", header: "Status", cell: (d) => <Status s={d.status} /> }]}
            mobile={(d) => <Row left={<><div className="text-sm font-semibold">{d.due} · {d.drug}</div><div className="text-xs text-muted-foreground">{d.patient} · {d.bed} · {d.route}</div></>} right={<Status s={d.status} />} />} />
        )}
        {tab === "Fluid balance" && (
          <div className="grid gap-4 xl:grid-cols-3">
            <Card title="Tunde Bakare · ICU2 (ml)" className="xl:col-span-2" action={<Btn size="sm" variant="soft" onClick={() => setFluid(true)}><Plus /> Add entry</Btn>}>
              <Bars data={fluidBalance} x="t" series={[{ key: "input", color: "var(--chart-1)", label: "Input" }, { key: "output", color: "var(--chart-3)", label: "Output" }]} />
            </Card>
            <Card title="24h totals">
              {(() => { const i = fluidBalance.reduce((a, b) => a + b.input, 0); const o = fluidBalance.reduce((a, b) => a + b.output, 0); return (
                <div className="space-y-3">
                  <Row left={<span className="flex items-center gap-2 text-sm"><Droplets className="size-4 text-primary" />Input</span>} right={<span className="font-bold">{i} ml</span>} />
                  <Row left={<span className="flex items-center gap-2 text-sm"><Droplets className="size-4 text-chart-3" />Output</span>} right={<span className="font-bold">{o} ml</span>} />
                  <div className="rounded-xl bg-brand-soft p-4 text-center"><div className="text-xs text-muted-foreground">Net balance</div><div className="font-display text-2xl font-extrabold text-primary">+{i - o} ml</div></div>
                </div>); })()}
            </Card>
          </div>
        )}
      </div>
      <ResponsiveSheet open={!!bed} onOpenChange={(o) => !o && setBed(null)} title={bed ? `${bed.label} · ${bed.patient}` : ""} description={bed ? `${bed.ward} · NEWS ${bed.news}` : ""} footer={bed?.patientId ? <Link to="/app/patients/$id" params={{ id: bed.patientId }} className="press inline-flex h-10 items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground">Open chart</Link> : null}>
        {bed && <div className="space-y-2">{doses.filter((d) => d.patient === bed.patient).map((d) => <div key={d.id} className="rounded-xl bg-surface p-3"><Row left={<><div className="text-sm font-semibold">{d.drug}</div><div className="text-xs text-muted-foreground">{d.due} · {d.route}</div></>} right={<Status s={d.status} />} /></div>)}<p className="pt-2 text-xs text-muted-foreground">Last vitals 07:30 · next check 11:30</p></div>}
      </ResponsiveSheet>
      <ResponsiveSheet open={!!dose} onOpenChange={(o) => !o && setDose(null)} title={dose?.drug ?? ""} description={dose ? `${dose.patient} · ${dose.bed} · ${dose.route} · due ${dose.due}` : ""}
        footer={dose && <><Btn variant="outline" onClick={() => give(dose, "Held")}>Hold dose</Btn><Btn onClick={() => give(dose, "Given")}><Check /> Mark given</Btn></>}>
        <p className="text-sm text-muted-foreground">Confirm the right patient, drug, dose, route and time before administering. Scan the wristband if available.</p>
      </ResponsiveSheet>
      <ResponsiveSheet open={fluid} onOpenChange={setFluid} title="Fluid entry" footer={<><Btn variant="outline" onClick={() => setFluid(false)}>Cancel</Btn><Btn onClick={() => { setFluid(false); toast.success("Fluid entry saved"); }}>Save</Btn></>}>
        <div className="grid grid-cols-2 gap-4"><Field label="Input (ml)"><input className={inputCls} inputMode="numeric" /></Field><Field label="Output (ml)"><input className={inputCls} inputMode="numeric" /></Field><Field label="Type" className="col-span-2"><select className={inputCls}><option>IV fluids</option><option>Oral</option><option>Urine</option><option>Drain</option></select></Field></div>
      </ResponsiveSheet>
    </>
  );
}
