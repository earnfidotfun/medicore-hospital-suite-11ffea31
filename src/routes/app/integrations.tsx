import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plug } from "lucide-react";
import { toast } from "sonner";
import { Btn, Field, inputCls, PageHeader, Pills, SearchBox, Status } from "@/components/mc/kit";
import { ResponsiveSheet } from "@/components/mc/sheet";
import { integrations as seed, type Integration } from "@/lib/mock";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/app/integrations")({
  head: () => pageHead("Integration Hub", "Connect payments, messaging, clinical systems and more."),
  component: Integrations,
});

type Cat = "All" | Integration["category"];
function Integrations() {
  const [rows, setRows] = useState(seed);
  const [cat, setCat] = useState<Cat>("All");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<Integration | null>(null);
  const shown = rows.filter((r) => (cat === "All" || r.category === cat) && r.name.toLowerCase().includes(q.toLowerCase()));
  const toggle = (i: Integration) => { setRows((r) => r.map((x) => (x.id === i.id ? { ...x, connected: !x.connected } : x))); setSel(null); toast.success(i.connected ? `${i.name} disconnected` : `${i.name} connected`); };
  return (
    <>
      <PageHeader title="Integration Hub" icon={Plug} subtitle={`${rows.filter((r) => r.connected).length} of ${rows.length} connected`} />
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Pills value={cat} onChange={setCat} options={(["All", "Payments", "Messaging", "Clinical", "Insurance", "Accounting", "Compliance"] as Cat[]).map((c) => ({ value: c, label: c }))} />
        <SearchBox value={q} onChange={setQ} placeholder="Search integrations" className="lg:w-72" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((i) => (
          <button key={i.id} onClick={() => setSel(i)} className="press lift animate-rise flex flex-col rounded-2xl border border-border/70 bg-card p-5 text-left shadow-(--shadow-soft)">
            <div className="flex items-start justify-between gap-2">
              <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-primary to-chart-2 font-display text-sm font-extrabold text-primary-foreground">{i.logo}</span>
              {i.connected ? <Status s="Connected" /> : <span className="rounded-full bg-muted px-2.5 py-1 text-[11.5px] font-semibold text-muted-foreground">Not connected</span>}
            </div>
            <div className="mt-4 font-display font-bold">{i.name}</div>
            <div className="text-[11px] font-semibold tracking-wide text-primary uppercase">{i.category}</div>
            <p className="mt-2 text-[13px] text-muted-foreground">{i.desc}</p>
          </button>
        ))}
      </div>
      <ResponsiveSheet open={!!sel} onOpenChange={(o) => !o && setSel(null)} title={sel?.name ?? ""} description={sel?.desc ?? ""}
        footer={sel && <>{sel.connected && <Btn variant="outline" onClick={() => toggle(sel)}>Disconnect</Btn>}<Btn onClick={() => (sel.connected ? (setSel(null), toast.success("Settings saved")) : toggle(sel))}>{sel.connected ? "Save" : "Connect"}</Btn></>}>
        {sel && (
          <div className="space-y-4">
            <Field label="Account / API key"><input className={inputCls} type="password" placeholder={sel.connected ? "••••••••••••" : "Paste key from provider dashboard"} /></Field>
            <Field label="Environment"><select className={inputCls}><option>Live</option><option>Test</option></select></Field>
            <p className="text-xs text-muted-foreground">Keys are stored encrypted and never shown again after saving.</p>
          </div>
        )}
      </ResponsiveSheet>
    </>
  );
}
