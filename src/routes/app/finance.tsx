import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownLeft, ArrowUpRight, Plus, PiggyBank, Wallet } from "lucide-react";
import { toast } from "sonner";
import { Btn, Card, DataList, Field, inputCls, Kpi, PageHeader, Pills, Row, SearchBox, Status } from "@/components/mc/kit";
import { ResponsiveSheet } from "@/components/mc/sheet";
import { AreaTrend } from "@/components/mc/charts";
import { monthly, naira, transactions, type Txn } from "@/lib/mock";
import { pageHead } from "@/lib/head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/finance")({
  head: () => pageHead("Income & expense", "Track money in and out, by category and method."),
  component: Finance,
});

function Finance() {
  const [rows, setRows] = useState<Txn[]>(transactions);
  const [tab, setTab] = useState<"All" | "Income" | "Expense">("All");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<Txn | null>(null);
  const [form, setForm] = useState({ kind: "Income" as Txn["kind"], desc: "", amount: "", category: "Consultations", method: "Transfer" });
  const income = rows.filter((r) => r.kind === "Income").reduce((a, r) => a + r.amount, 0);
  const expense = rows.filter((r) => r.kind === "Expense").reduce((a, r) => a + r.amount, 0);
  const shown = useMemo(() => rows.filter((r) => (tab === "All" || r.kind === tab) && r.desc.toLowerCase().includes(q.toLowerCase())), [rows, tab, q]);
  const save = () => {
    const amount = Number(form.amount);
    if (!form.desc || !amount) { toast.error("Add a description and amount"); return; }
    setRows((r) => [{ id: `t${Date.now()}`, date: "Dec 2", desc: form.desc, category: form.category, kind: form.kind, amount, method: form.method }, ...r]);
    toast.success(`${form.kind} recorded`, { description: naira(amount) });
    setForm({ ...form, desc: "", amount: "" });
    setOpen(false);
  };
  const amt = (r: Txn) => <span className={cn("font-semibold tabular-nums", r.kind === "Income" ? "text-success" : "text-foreground")}>{r.kind === "Income" ? "+" : "−"}{naira(r.amount)}</span>;
  return (
    <>
      <PageHeader title="Income & expense" icon={Wallet} subtitle="December 2026 · all branches" actions={<Btn onClick={() => setOpen(true)}><Plus /> <span className="hidden sm:inline">Record entry</span></Btn>} />
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-3">
        <Kpi label="Income (period)" value={naira(income)} icon={ArrowDownLeft} tone="success" trend={{ v: "11%", up: true }} />
        <Kpi label="Expenses (period)" value={naira(expense)} icon={ArrowUpRight} tone="danger" />
        <Kpi label="Net position" value={naira(income - expense)} icon={PiggyBank} className="col-span-2 xl:col-span-1" />
      </div>
      <Card title="Cash flow (₦M)" className="mt-4"><AreaTrend data={monthly} x="m" height={200} series={[{ key: "income", color: "var(--chart-3)", label: "Income" }, { key: "expense", color: "var(--chart-5)", label: "Expense" }]} /></Card>
      <div className="mt-5 mb-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <Pills value={tab} onChange={setTab} options={[{ value: "All", label: "All", count: rows.length }, { value: "Income", label: "Income" }, { value: "Expense", label: "Expense" }]} />
        <SearchBox value={q} onChange={setQ} placeholder="Search entries" className="md:w-72" />
      </div>
      <DataList rows={shown} onRow={setDetail}
        cols={[
          { key: "d", header: "Date", cell: (r) => <span className="text-muted-foreground">{r.date}</span> },
          { key: "desc", header: "Description", cell: (r) => <span className="font-medium">{r.desc}</span> },
          { key: "c", header: "Category", cell: (r) => r.category },
          { key: "m", header: "Method", cell: (r) => <span className="text-muted-foreground">{r.method}</span> },
          { key: "k", header: "Type", cell: (r) => <Status s={r.kind} /> },
          { key: "a", header: "Amount", className: "text-right", cell: amt },
        ]}
        mobile={(r) => <Row left={<><div className="truncate text-sm font-semibold">{r.desc}</div><div className="text-xs text-muted-foreground">{r.date} · {r.category}</div></>} right={amt(r)} />}
      />
      <ResponsiveSheet open={open} onOpenChange={setOpen} title="Record entry" footer={<><Btn variant="outline" onClick={() => setOpen(false)}>Cancel</Btn><Btn onClick={save}>Save entry</Btn></>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid grid-cols-2 gap-1 rounded-2xl bg-surface p-1 sm:col-span-2">
            {(["Income", "Expense"] as const).map((k) => (
              <button key={k} onClick={() => setForm({ ...form, kind: k })} className={cn("press h-10 rounded-xl text-sm font-semibold", form.kind === k ? "bg-card shadow-(--shadow-soft)" : "text-muted-foreground")}>{k}</button>
            ))}
          </div>
          <Field label="Amount (₦)" className="sm:col-span-2"><input className={cn(inputCls, "h-14 text-2xl font-bold md:h-14")} inputMode="numeric" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value.replace(/\D/g, "") })} placeholder="0" /></Field>
          <Field label="Description" className="sm:col-span-2"><input className={inputCls} value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} placeholder="What was it for?" /></Field>
          <Field label="Category"><select className={inputCls} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{["Consultations", "Laboratory", "Pharmacy", "Inpatient", "Insurance", "Payroll", "Supplies", "Utilities"].map((c) => <option key={c}>{c}</option>)}</select></Field>
          <Field label="Method"><select className={inputCls} value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })}>{["Transfer", "Card", "Cash", "HMO"].map((c) => <option key={c}>{c}</option>)}</select></Field>
        </div>
      </ResponsiveSheet>
      <ResponsiveSheet open={!!detail} onOpenChange={(o) => !o && setDetail(null)} title={detail?.desc ?? ""} description={detail ? `${detail.date} · ${detail.method}` : ""} footer={<Btn variant="outline" onClick={() => setDetail(null)}>Close</Btn>}>
        {detail && (
          <div className="space-y-3 text-sm">
            <div className="rounded-2xl bg-surface p-5 text-center"><div className="font-display text-3xl font-extrabold">{naira(detail.amount)}</div><div className="mt-2"><Status s={detail.kind} /></div></div>
            <Row left={<span className="text-muted-foreground">Category</span>} right={detail.category} />
            <Row left={<span className="text-muted-foreground">Reference</span>} right={detail.id.toUpperCase()} />
          </div>
        )}
      </ResponsiveSheet>
    </>
  );
}
