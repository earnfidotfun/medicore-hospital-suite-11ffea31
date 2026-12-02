import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Boxes, PackageCheck, Pill, Plus } from "lucide-react";
import { toast } from "sonner";
import { Btn, DataList, Field, inputCls, Kpi, PageHeader, Pills, Row, SearchBox, Status } from "@/components/mc/kit";
import { ResponsiveSheet } from "@/components/mc/sheet";
import { inventory as invSeed, naira, prescriptions as seed, type Rx, type Stock } from "@/lib/mock";
import { pageHead } from "@/lib/head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/pharmacy")({
  head: () => pageHead("Pharmacy", "Dispense prescriptions and manage drug stock."),
  component: Pharmacy,
});

function Pharmacy() {
  const [tab, setTab] = useState<"Prescriptions" | "Stock">("Prescriptions");
  const [rx, setRx] = useState(seed);
  const [stock, setStock] = useState(invSeed);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<Rx | null>(null);
  const [item, setItem] = useState<Stock | null>(null);
  const [addQty, setAddQty] = useState("");
  const dispense = (r: Rx) => {
    setRx((x) => x.map((y) => (y.id === r.id ? { ...y, status: "Dispensed" } : y)));
    setStock((s) => s.map((i) => (i.name === r.drug ? { ...i, qty: Math.max(0, i.qty - r.qty) } : i)));
    setSel(null);
    toast.success(`Dispensed ${r.drug}`, { description: `${r.qty} units to ${r.patient}` });
  };
  const low = stock.filter((s) => s.qty <= s.reorder);
  return (
    <>
      <PageHeader title="Pharmacy" icon={Pill} subtitle="Dispensary · main store" />
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <Kpi label="To dispense" value={String(rx.filter((r) => r.status === "New" || r.status === "Partially filled").length)} icon={Pill} />
        <Kpi label="Dispensed today" value={String(rx.filter((r) => r.status === "Dispensed").length + 41)} icon={PackageCheck} tone="success" />
        <Kpi label="Low / out of stock" value={String(low.length)} icon={AlertTriangle} tone="danger" />
        <Kpi label="Stock value" value={naira(stock.reduce((a, s) => a + s.qty * s.price, 0))} icon={Boxes} tone="info" />
      </div>
      <div className="mt-5 mb-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Pills value={tab} onChange={setTab} options={[{ value: "Prescriptions", label: "Prescriptions", count: rx.length }, { value: "Stock", label: "Stock", count: stock.length }]} />
        <SearchBox value={q} onChange={setQ} placeholder={tab === "Stock" ? "Search drugs" : "Search prescriptions"} className="lg:w-72" />
      </div>
      <div key={tab} className="animate-rise">
        {tab === "Prescriptions" ? (
          <DataList rows={rx.filter((r) => `${r.patient} ${r.drug}`.toLowerCase().includes(q.toLowerCase()))} onRow={setSel}
            cols={[{ key: "id", header: "Rx", cell: (r) => <span className="font-mono text-xs text-muted-foreground">{r.id}</span> }, { key: "p", header: "Patient", cell: (r) => <span className="font-semibold">{r.patient}</span> }, { key: "d", header: "Drug", cell: (r) => r.drug }, { key: "do", header: "Dose", cell: (r) => <span className="text-muted-foreground">{r.dose}</span> }, { key: "q", header: "Qty", cell: (r) => r.qty }, { key: "s", header: "Status", cell: (r) => <Status s={r.status} /> }]}
            mobile={(r) => <Row left={<><div className="truncate text-sm font-semibold">{r.drug}</div><div className="truncate text-xs text-muted-foreground">{r.patient} · {r.qty} units</div></>} right={<Status s={r.status} />} />} />
        ) : (
          <DataList rows={stock.filter((s) => s.name.toLowerCase().includes(q.toLowerCase()))} onRow={setItem}
            cols={[{ key: "n", header: "Drug", cell: (s) => <span className="font-semibold">{s.name}</span> }, { key: "c", header: "Category", cell: (s) => s.category }, { key: "q", header: "On hand", cell: (s) => <StockBar s={s} /> }, { key: "e", header: "Expiry", cell: (s) => <span className="text-muted-foreground">{s.expiry}</span> }, { key: "p", header: "Unit price", className: "text-right", cell: (s) => naira(s.price) }]}
            mobile={(s) => <Row left={<><div className="truncate text-sm font-semibold">{s.name}</div><div className="mt-1.5"><StockBar s={s} /></div></>} right={<span className="text-sm font-semibold">{naira(s.price)}</span>} />} />
        )}
      </div>
      <ResponsiveSheet open={!!sel} onOpenChange={(o) => !o && setSel(null)} title={sel?.drug ?? ""} description={sel ? `${sel.id} · ${sel.patient} · ${sel.by}` : ""}
        footer={sel && (sel.status === "Dispensed" ? <Btn variant="outline" onClick={() => setSel(null)}>Close</Btn> : sel.status === "Out of stock" ? <Btn variant="soft" onClick={() => { setSel(null); toast.success("Purchase request raised"); }}>Request restock</Btn> : <Btn onClick={() => dispense(sel)}><PackageCheck /> Dispense {sel.qty}</Btn>)}>
        {sel && <div className="space-y-3 text-sm"><Row left={<span className="text-muted-foreground">Dose</span>} right={sel.dose} /><Row left={<span className="text-muted-foreground">Quantity</span>} right={sel.qty} /><Row left={<span className="text-muted-foreground">In stock</span>} right={stock.find((s) => s.name === sel.drug)?.qty ?? 0} /><Row left={<span className="text-muted-foreground">Status</span>} right={<Status s={sel.status} />} /><div className="rounded-xl bg-success-soft p-3 text-[13px] text-success">No interactions found with current medications.</div></div>}
      </ResponsiveSheet>
      <ResponsiveSheet open={!!item} onOpenChange={(o) => { if (!o) { setItem(null); setAddQty(""); } }} title={item?.name ?? ""} description={item ? `${item.category} · reorder at ${item.reorder}` : ""}
        footer={item && <Btn onClick={() => { const n = Number(addQty); if (!n) { toast.error("Enter a quantity"); return; } setStock((s) => s.map((x) => (x.id === item.id ? { ...x, qty: x.qty + n } : x))); toast.success(`Received ${n} × ${item.name}`); setItem(null); setAddQty(""); }}><Plus /> Receive stock</Btn>}>
        {item && <div className="space-y-4"><StockBar s={item} /><Field label="Quantity received"><input className={inputCls} inputMode="numeric" value={addQty} onChange={(e) => setAddQty(e.target.value.replace(/\D/g, ""))} placeholder="0" /></Field></div>}
      </ResponsiveSheet>
    </>
  );
}

function StockBar({ s }: { s: Stock }) {
  const pct = Math.min(100, Math.round((s.qty / (s.reorder * 3)) * 100));
  const tone = s.qty === 0 ? "bg-destructive" : s.qty <= s.reorder ? "bg-warning" : "bg-success";
  return (
    <div className="flex items-center gap-2.5">
      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full transition-all duration-700", tone)} style={{ width: `${pct}%` }} /></div>
      <span className="text-[13px] font-semibold tabular-nums">{s.qty}</span>
    </div>
  );
}
