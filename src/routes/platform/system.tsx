import { createFileRoute } from "@tanstack/react-router";
import { Cpu, Database, HardDrive, RefreshCw, Server, Zap } from "lucide-react";
import { toast } from "sonner";
import { Btn, Card, Kpi, PageHeader, Row, Status } from "@/components/mc/kit";
import { AreaTrend } from "@/components/mc/charts";
import { auditEvents, services } from "@/lib/mock";
import { pageHead } from "@/lib/head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/platform/system")({
  head: () => pageHead("System health", "Service status, latency and infrastructure."),
  component: SystemHealth,
});

const latency = ["00", "04", "08", "12", "16", "20"].map((h, i) => ({ h: `${h}:00`, p50: [62, 58, 80, 96, 88, 70][i] ?? 60, p95: [140, 130, 210, 260, 230, 170][i] ?? 150 }));

function SystemHealth() {
  return (
    <>
      <PageHeader title="System health" icon={Server} subtitle="All regions · eu-west & af-south" actions={<Btn variant="outline" size="sm" onClick={() => toast("Status refreshed")}><RefreshCw /> <span className="hidden sm:inline">Refresh</span></Btn>} />
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <Kpi label="Requests / min" value="18.4k" icon={Zap} />
        <Kpi label="CPU (avg)" value="41%" icon={Cpu} tone="info" />
        <Kpi label="DB connections" value="312" icon={Database} tone="success" />
        <Kpi label="Storage used" value="2.8 TB" icon={HardDrive} tone="warning" />
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {services.map((s) => (
          <div key={s.name} className="lift animate-rise rounded-2xl border border-border/70 bg-card p-5 shadow-(--shadow-soft)">
            <Row left={<div className="truncate font-semibold">{s.name}</div>} right={<Status s={s.status} />} />
            <div className="mt-4 flex gap-[3px]">{Array.from({ length: 30 }, (_, i) => <span key={i} className={cn("h-7 flex-1 rounded-sm", s.status === "Degraded" && i > 26 ? "bg-warning" : "bg-success/70")} />)}</div>
            <div className="mt-3 flex justify-between text-xs text-muted-foreground"><span>{s.latency} ms</span><span>{s.uptime}% uptime</span></div>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card title="API latency (ms)" className="xl:col-span-2"><AreaTrend data={latency} x="h" series={[{ key: "p95", color: "var(--chart-2)", label: "p95" }, { key: "p50", color: "var(--chart-1)", label: "p50" }]} /></Card>
        <Card title="Audit log">{auditEvents.map((e) => <div key={e.what} className="border-b border-border/60 py-2.5 last:border-0"><div className="text-[13px]">{e.what}</div><div className="text-[11px] text-muted-foreground">{e.who} · {e.when}</div></div>)}</Card>
      </div>
    </>
  );
}
