import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, CreditCard, Percent, TrendingUp, Wallet } from "lucide-react";
import { toast } from "sonner";
import { Btn, Card, DataList, Kpi, PageHeader, Pills, Row, Status } from "@/components/mc/kit";
import { Bars, Donut } from "@/components/mc/charts";
import { nairaShort, platformMrr, tenants } from "@/lib/mock";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/platform/revenue")({
  head: () => pageHead("Revenue", "Subscription revenue, collections and churn."),
  component: Revenue,
});

function Revenue() {
  const [f, setF] = useState<"All" | "Paid" | "Past due">("All");
  const invoices = tenants.filter((t) => t.mrr > 0).map((t) => ({ id: `INV-${t.id.toUpperCase()}-12`, hospital: t.name, amount: t.mrr, status: t.status === "Past due" || t.status === "Suspended" ? "Past due" : "Paid", due: "Dec 1" }));
  const shown = invoices.filter((i) => f === "All" || i.status === f);
  return (
    <>
      <PageHeader title="Revenue" icon={CreditCard} subtitle="Subscriptions & collections" />
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <Kpi label="MRR" value="₦3.95M" icon={Wallet} tone="success" trend={{ v: "9.7%", up: true }} />
        <Kpi label="ARR run-rate" value="₦47.4M" icon={TrendingUp} />
        <Kpi label="Net churn" value="1.4%" icon={Percent} tone="info" trend={{ v: "0.3%", up: false }} />
        <Kpi label="Overdue" value={nairaShort(invoices.filter((i) => i.status === "Past due").reduce((a, i) => a + i.amount, 0))} icon={AlertTriangle} tone="danger" />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card title="MRR by month (₦M)" className="xl:col-span-2"><Bars data={platformMrr} x="m" series={[{ key: "mrr", color: "var(--chart-1)", label: "MRR" }]} /></Card>
        <Card title="Revenue by plan"><Donut data={[{ name: "Enterprise", value: 58 }, { name: "Growth", value: 33 }, { name: "Starter", value: 9 }]} /></Card>
      </div>
      <div className="mt-5 mb-3"><Pills value={f} onChange={setF} options={[{ value: "All", label: "All invoices" }, { value: "Paid", label: "Paid" }, { value: "Past due", label: "Past due" }]} /></div>
      <DataList rows={shown}
        cols={[{ key: "i", header: "Invoice", cell: (i) => <span className="font-mono text-xs">{i.id}</span> }, { key: "h", header: "Hospital", cell: (i) => <span className="font-semibold">{i.hospital}</span> }, { key: "d", header: "Due", cell: (i) => i.due }, { key: "s", header: "Status", cell: (i) => <Status s={i.status} /> }, { key: "a", header: "Amount", className: "text-right", cell: (i) => <span className="font-semibold">{nairaShort(i.amount)}</span> }, { key: "x", header: "", className: "text-right", cell: (i) => i.status === "Past due" ? <Btn size="sm" variant="soft" onClick={() => toast.success("Reminder sent", { description: i.hospital })}>Remind</Btn> : null }]}
        mobile={(i) => <Row left={<><div className="truncate text-sm font-semibold">{i.hospital}</div><div className="text-xs text-muted-foreground">{i.id} · {nairaShort(i.amount)}</div></>} right={<Status s={i.status} />} />} />
    </>
  );
}
