import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, Clock, Download, HeartHandshake, TrendingUp, Users } from "lucide-react";
import { toast } from "sonner";
import { Btn, Card, Kpi, Pills } from "@/components/mc/kit";
import { AreaTrend, Bars, Donut } from "@/components/mc/charts";
import { deptMix, doctors, monthly, weekly } from "@/lib/mock";
import { pageHead } from "@/lib/head";
import { PageHeader } from "@/components/mc/kit";

export const Route = createFileRoute("/app/analytics")({
  head: () => pageHead("Analytics", "Patient volume, revenue trends and clinical performance."),
  component: Analytics,
});

function Analytics() {
  const [range, setRange] = useState<"7d" | "30d" | "6m">("6m");
  return (
    <>
      <PageHeader title="Analytics" icon={BarChart3} subtitle="How the hospital is performing" actions={<Btn variant="outline" size="sm" onClick={() => toast.success("Report exported", { description: "analytics-dec-2026.pdf" })}><Download /> <span className="hidden sm:inline">Export</span></Btn>} />
      <Pills value={range} onChange={setRange} className="mb-5" options={[{ value: "7d", label: "7 days" }, { value: "30d", label: "30 days" }, { value: "6m", label: "6 months" }]} />
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <Kpi label="Unique patients" value="7,633" icon={Users} trend={{ v: "9%", up: true }} />
        <Kpi label="Avg. wait time" value="18 min" icon={Clock} tone="info" trend={{ v: "4 min", up: true }} />
        <Kpi label="Readmission rate" value="3.2%" icon={TrendingUp} tone="warning" trend={{ v: "0.4%", up: false }} />
        <Kpi label="Patient satisfaction" value="4.7/5" icon={HeartHandshake} tone="success" />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card title="Revenue vs expense (₦M)" className="xl:col-span-2">
          <AreaTrend data={monthly} x="m" series={[{ key: "income", color: "var(--chart-1)", label: "Income" }, { key: "expense", color: "var(--chart-5)", label: "Expense" }]} />
        </Card>
        <Card title="Visits by department"><Donut data={deptMix} /></Card>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Card title="Patient volume"><Bars data={monthly} x="m" series={[{ key: "patients", color: "var(--chart-2)", label: "Patients" }]} /></Card>
        <Card title="Clinician load this week">
          <div className="space-y-4">
            {doctors.map((d, i) => {
              const v = [86, 72, 64, 51][i] ?? 40;
              return (
                <div key={d}>
                  <div className="mb-1.5 flex justify-between text-[13px]"><span className="font-semibold">{d}</span><span className="text-muted-foreground">{v} consults</span></div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-linear-to-r from-primary to-chart-2" style={{ width: `${v}%` }} /></div>
                </div>
              );
            })}
            <p className="pt-1 text-xs text-muted-foreground">Busiest day: {weekly.reduce((a, b) => (b.visits > a.visits ? b : a)).d}</p>
          </div>
        </Card>
      </div>
    </>
  );
}
