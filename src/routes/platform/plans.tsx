import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Layers, Pencil } from "lucide-react";
import { toast } from "sonner";
import { Btn, Field, inputCls, PageHeader } from "@/components/mc/kit";
import { ResponsiveSheet } from "@/components/mc/sheet";
import { naira, plans as seed, type Plan } from "@/lib/mock";
import { pageHead } from "@/lib/head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/platform/plans")({
  head: () => pageHead("Plans", "Subscription plans and pricing for hospitals."),
  component: Plans,
});

function Plans() {
  const [rows, setRows] = useState(seed);
  const [edit, setEdit] = useState<Plan | null>(null);
  const [price, setPrice] = useState("");
  return (
    <>
      <PageHeader title="Plans" icon={Layers} subtitle="Pricing shown to hospitals at sign-up" />
      <div className="grid gap-4 md:grid-cols-3">
        {rows.map((p) => (
          <div key={p.id} className={cn("lift animate-rise relative flex flex-col rounded-3xl border bg-card p-6 shadow-(--shadow-soft)", p.popular ? "border-primary ring-4 ring-primary/10" : "border-border/70")}>
            {p.popular && <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-[11px] font-bold text-primary-foreground shadow-(--shadow-brand)">Most popular</span>}
            <div className="font-display text-lg font-bold">{p.name}</div>
            <div className="mt-3 font-display text-3xl font-extrabold">{naira(p.price)}<span className="text-sm font-medium text-muted-foreground">/mo</span></div>
            <div className="mt-1 text-xs text-muted-foreground">{p.hospitals} hospitals subscribed</div>
            <ul className="mt-5 flex-1 space-y-2.5">{p.features.map((f) => <li key={f} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{f}</li>)}</ul>
            <Btn variant={p.popular ? "primary" : "outline"} className="mt-6 w-full" onClick={() => { setEdit(p); setPrice(String(p.price)); }}><Pencil /> Edit plan</Btn>
          </div>
        ))}
      </div>
      <ResponsiveSheet open={!!edit} onOpenChange={(o) => !o && setEdit(null)} title={edit ? `Edit ${edit.name}` : ""} description="Existing subscribers keep their price until renewal."
        footer={<><Btn variant="outline" onClick={() => setEdit(null)}>Cancel</Btn><Btn onClick={() => { if (!edit) return; setRows((r) => r.map((x) => (x.id === edit.id ? { ...x, price: Number(price) || x.price } : x))); toast.success(`${edit.name} updated`); setEdit(null); }}>Save plan</Btn></>}>
        <Field label="Monthly price (₦)"><input className={inputCls} inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value.replace(/\D/g, ""))} /></Field>
      </ResponsiveSheet>
    </>
  );
}
