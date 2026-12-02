import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownLeft, ArrowUpRight, Download, Network, RefreshCw, Send, CheckCircle2, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { Btn, Card, DataList, Field, inputCls, Kpi, PageHeader, Pills, Row, Status } from "@/components/mc/kit";
import { ResponsiveSheet } from "@/components/mc/sheet";
import { hl7Queue as seed, patients, type Hl7 } from "@/lib/mock";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/app/interop")({
  head: () => pageHead("Interoperability", "HL7 message queue and FHIR exports."),
  component: Interop,
});

function Interop() {
  const [tab, setTab] = useState<"HL7 queue" | "FHIR export">("HL7 queue");
  const [rows, setRows] = useState(seed);
  const [sel, setSel] = useState<Hl7 | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const retry = (m: Hl7) => { setRows((r) => r.map((x) => (x.id === m.id ? { ...x, status: "Delivered" } : x))); setSel(null); toast.success(`${m.id} re-sent`); };
  return (
    <>
      <PageHeader title="Interoperability" icon={Network} subtitle="HL7 v2 · FHIR R4" actions={<Btn variant="outline" size="sm" onClick={() => toast("Queue refreshed")}><RefreshCw /> <span className="hidden sm:inline">Refresh</span></Btn>} />
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <Kpi label="Messages today" value="1,284" icon={Network} />
        <Kpi label="Delivered" value={`${rows.filter((r) => r.status === "Delivered").length + 1270}`} icon={CheckCircle2} tone="success" />
        <Kpi label="Queued" value={String(rows.filter((r) => r.status === "Queued").length)} icon={Send} tone="warning" />
        <Kpi label="Failed" value={String(rows.filter((r) => r.status === "Failed").length)} icon={AlertTriangle} tone="danger" />
      </div>
      <Pills value={tab} onChange={setTab} className="my-5" options={[{ value: "HL7 queue", label: "HL7 queue" }, { value: "FHIR export", label: "FHIR export" }]} />
      <div key={tab} className="animate-rise">
        {tab === "HL7 queue" ? (
          <DataList rows={rows} onRow={setSel}
            cols={[{ key: "id", header: "Message", cell: (m) => <span className="font-mono text-xs">{m.id}</span> }, { key: "t", header: "Type", cell: (m) => <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs">{m.type}</span> }, { key: "d", header: "Direction", cell: (m) => <span className="flex items-center gap-1.5 text-muted-foreground">{m.direction === "Inbound" ? <ArrowDownLeft className="size-4 text-info" /> : <ArrowUpRight className="size-4 text-primary" />}{m.direction}</span> }, { key: "s", header: "System", cell: (m) => m.system }, { key: "p", header: "Patient", cell: (m) => m.patient }, { key: "tm", header: "Time", cell: (m) => <span className="text-muted-foreground">{m.time}</span> }, { key: "st", header: "Status", cell: (m) => <Status s={m.status} /> }]}
            mobile={(m) => <Row left={<><div className="text-sm font-semibold">{m.type} · {m.system}</div><div className="text-xs text-muted-foreground">{m.patient} · {m.time}</div></>} right={<Status s={m.status} />} />} />
        ) : (
          <div className="grid gap-4 xl:grid-cols-3">
            <Card title="Export patient bundle" className="xl:col-span-2">
              <p className="text-sm text-muted-foreground">Generate a FHIR R4 bundle with Patient, Encounter, Observation, MedicationRequest and DiagnosticReport resources.</p>
              <Btn className="mt-4" onClick={() => setExportOpen(true)}><Download /> New export</Btn>
            </Card>
            <Card title="Endpoints">
              {[["FHIR base URL", "Active"], ["State HIE", "Active"], ["National ID (NIN)", "Degraded"]].map(([n, s]) => <div key={n} className="border-b border-border/60 py-2.5 last:border-0"><Row left={<span className="text-sm">{n}</span>} right={<Status s={s ?? "Active"} />} /></div>)}
            </Card>
          </div>
        )}
      </div>
      <ResponsiveSheet open={!!sel} onOpenChange={(o) => !o && setSel(null)} title={sel ? `${sel.id} · ${sel.type}` : ""} description={sel ? `${sel.direction} · ${sel.system}` : ""} wide
        footer={sel && (sel.status === "Delivered" ? <Btn variant="outline" onClick={() => setSel(null)}>Close</Btn> : <Btn onClick={() => retry(sel)}><RefreshCw /> Retry delivery</Btn>)}>
        {sel && <pre className="overflow-x-auto rounded-2xl bg-foreground p-4 font-mono text-[11.5px] leading-relaxed text-background">{`MSH|^~\\&|MEDICORE|LAGOON|${sel.system.toUpperCase().replace(/ /g, "_")}|STATE|20261202${sel.time.replace(":", "")}||${sel.type}|${sel.id}|P|2.5\nPID|1||MC-10421^^^MRN||${sel.patient.split(" ").reverse().join("^")}||19900101|F\nPV1|1|I|WARD^B4^01||||^Bello^Ade`}</pre>}
      </ResponsiveSheet>
      <ResponsiveSheet open={exportOpen} onOpenChange={setExportOpen} title="FHIR export" footer={<><Btn variant="outline" onClick={() => setExportOpen(false)}>Cancel</Btn><Btn onClick={() => { setExportOpen(false); toast.success("Bundle ready", { description: "fhir-bundle.json downloaded" }); }}>Generate</Btn></>}>
        <div className="grid gap-4"><Field label="Patient"><select className={inputCls}>{patients.map((p) => <option key={p.id}>{p.name} · {p.mrn}</option>)}</select></Field><Field label="Date range"><select className={inputCls}><option>Last 12 months</option><option>All time</option></select></Field></div>
      </ResponsiveSheet>
    </>
  );
}
