import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, ArrowRight, Building2, CreditCard, Server, UserPlus, Users } from "lucide-react";
import { Avatar, Card, Kpi, PageHeader, Row, Status } from "@/components/mc/kit";
import { AreaTrend } from "@/components/mc/charts";
import { auditEvents, nairaShort, platformMrr, services, tenants } from "@/lib/mock";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/platform/")({
  head: () => pageHead("Platform overview", "Medicore platform health, hospitals and revenue."),
  component: Overview,
});

function Overview() {
  const mrr = tenants.reduce((a, t) => a + t.mrr, 0);
  return (
    <>
      <PageHeader title="Platform overview" icon={Activity} subtitle="All Medicore tenants · live" />
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <Kpi label="Active hospitals" value="61" icon={Building2} trend={{ v: "4 new", up: true }} />
        <Kpi label="Monthly recurring revenue" value="₦3.95M" icon={CreditCard} tone="success" trend={{ v: "9.7%", up: true }} />
        <Kpi label="Staff users" value="4,812" icon={Users} tone="info" />
        <Kpi label="API uptime (30d)" value="99.97%" icon={Server} tone="warning" />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card title="MRR growth (₦M)" className="xl:col-span-2"><AreaTrend data={platformMrr} x="m" series={[{ key: "mrr", color: "var(--chart-1)", label: "MRR" }]} /></Card>
        <Card title="Services" action={<Link to="/platform/system" className="text-[13px] font-semibold text-primary">Details</Link>}>
          {services.map((s) => <div key={s.name} className="border-b border-border/60 py-2.5 last:border-0"><Row left={<span className="text-sm">{s.name}</span>} right={<Status s={s.status} />} /></div>)}
        </Card>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card title="Top hospitals by MRR" className="xl:col-span-2" pad={false} action={<Link to="/platform/hospitals" className="flex items-center gap-1 text-[13px] font-semibold text-primary">All <ArrowRight className="size-3.5" /></Link>}>
          <ul className="px-2 pb-2">
            {[...tenants].sort((a, b) => b.mrr - a.mrr).slice(0, 5).map((t) => (
              <li key={t.id}><Link to="/platform/hospitals/$id" params={{ id: t.id }} className="press grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-muted">
                <Avatar name={t.name} /><span className="min-w-0"><span className="block truncate text-sm font-semibold">{t.name}</span><span className="block text-xs text-muted-foreground">{t.city} · {t.plan}</span></span>
                <span className="text-sm font-bold">{nairaShort(t.mrr)}</span>
              </Link></li>
            ))}
          </ul>
          <div className="px-5 pb-4 text-xs text-muted-foreground">Listed tenants total {nairaShort(mrr)}/mo</div>
        </Card>
        <Card title="Recent activity">
          {auditEvents.map((e) => <div key={e.what} className="mb-3 flex gap-3 last:mb-0"><span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-brand-soft text-primary"><UserPlus className="size-3.5" /></span><div className="min-w-0"><div className="text-[13px] leading-snug">{e.what}</div><div className="mt-0.5 truncate text-[11px] text-muted-foreground">{e.who} · {e.when}</div></div></div>)}
        </Card>
      </div>
    </>
  );
}
