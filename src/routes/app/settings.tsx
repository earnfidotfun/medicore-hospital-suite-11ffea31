import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Bell, Building, ChevronRight, CreditCard, Globe, Lock, Settings, ShieldCheck, Users } from "lucide-react";
import { toast } from "sonner";
import { Avatar, Btn, Card, Field, inputCls, PageHeader, Row, Status, Toggle } from "@/components/mc/kit";
import { ResponsiveSheet } from "@/components/mc/sheet";
import { pageHead } from "@/lib/head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/settings")({
  head: () => pageHead("Settings", "Hospital profile, modules, team, billing and security."),
  component: SettingsPage,
});

const sections = [
  { id: "general", label: "Hospital profile", icon: Building },
  { id: "modules", label: "Modules", icon: Globe },
  { id: "team", label: "Team & roles", icon: Users },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "billing", label: "Plan & billing", icon: CreditCard },
  { id: "security", label: "Security", icon: Lock },
] as const;
type Sec = (typeof sections)[number]["id"];

function SettingsPage() {
  const [sec, setSec] = useState<Sec>("general");
  const [mobileOpen, setMobileOpen] = useState(false);
  const pick = (s: Sec) => { setSec(s); setMobileOpen(true); };
  const current = sections.find((s) => s.id === sec)!;
  return (
    <>
      <PageHeader title="Settings" icon={Settings} subtitle="Lagoon Specialist Hospital" />
      <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
        <nav className="overflow-hidden rounded-2xl border border-border/70 bg-card lg:self-start lg:border-0 lg:bg-transparent">
          {sections.map((s) => (
            <button key={s.id} onClick={() => pick(s.id)} className={cn("press flex w-full items-center gap-3 border-b border-border/50 px-4 py-3.5 text-left text-sm font-medium last:border-0 lg:mb-0.5 lg:rounded-xl lg:border-0 lg:py-2.5", sec === s.id ? "lg:bg-sidebar-accent lg:text-sidebar-accent-foreground" : "lg:text-muted-foreground lg:hover:bg-muted")}>
              <span className="grid size-8 place-items-center rounded-lg bg-brand-soft text-primary lg:size-auto lg:bg-transparent"><s.icon className="size-4" /></span>
              {s.label}
              <ChevronRight className="ml-auto size-4 text-muted-foreground lg:hidden" />
            </button>
          ))}
        </nav>
        <div key={sec} className="animate-rise hidden lg:block"><Section id={sec} /></div>
      </div>
      <div className="lg:hidden">
        <ResponsiveSheet open={mobileOpen} onOpenChange={setMobileOpen} title={current.label}><Section id={sec} /></ResponsiveSheet>
      </div>
    </>
  );
}

function Section({ id }: { id: Sec }) {
  const [mods, setMods] = useState<Record<string, boolean>>({ Pharmacy: true, Laboratory: true, Nursing: true, Televisit: true, "Blood bank": false, Ambulance: false, "Patient portal": true, "AI assistant": false });
  const [notif, setNotif] = useState<Record<string, boolean>>({ "SMS appointment reminders": true, "WhatsApp lab results": false, "Email daily summary": true, "Critical lab alerts": true });
  const [secu, setSecu] = useState<Record<string, boolean>>({ "Two-factor sign-in for all staff": true, "Auto sign-out after 15 min idle": true, "Restrict sign-in to hospital network": false });
  const save = () => toast.success("Changes saved");
  if (id === "general") return (
    <Card title="Hospital profile">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Hospital name" className="sm:col-span-2"><input className={inputCls} defaultValue="Lagoon Specialist Hospital" /></Field>
        <Field label="Email"><input className={inputCls} defaultValue="hello@lagoonhospital.ng" /></Field>
        <Field label="Phone"><input className={inputCls} defaultValue="+234 1 270 0000" /></Field>
        <Field label="Currency"><select className={inputCls}><option>NGN · Naira</option><option>USD</option><option>GHS</option></select></Field>
        <Field label="Time zone"><select className={inputCls}><option>Africa/Lagos (WAT)</option></select></Field>
        <Field label="Address" className="sm:col-span-2"><input className={inputCls} defaultValue="12 Alfred Rewane Rd, Ikoyi, Lagos" /></Field>
      </div>
      <Btn className="mt-5" onClick={save}>Save changes</Btn>
    </Card>
  );
  if (id === "modules") return (
    <Card title="Modules">{Object.entries(mods).map(([k, v]) => <div key={k} className="border-b border-border/60 py-3.5 last:border-0"><Row left={<span className="text-sm font-medium">{k}</span>} right={<Toggle label={k} on={v} onChange={(n) => { setMods({ ...mods, [k]: n }); toast.success(`${k} ${n ? "enabled" : "disabled"}`); }} />} /></div>)}</Card>
  );
  if (id === "notifications") return (
    <Card title="Notifications">{Object.entries(notif).map(([k, v]) => <div key={k} className="border-b border-border/60 py-3.5 last:border-0"><Row left={<span className="text-sm font-medium">{k}</span>} right={<Toggle label={k} on={v} onChange={(n) => setNotif({ ...notif, [k]: n })} />} /></div>)}</Card>
  );
  if (id === "team") return (
    <Card title="Team & roles" action={<Btn size="sm" onClick={() => toast.success("Invite sent")}>Invite</Btn>}>
      {[["Kemi Adebayo", "Hospital admin"], ["Dr. Bello", "Doctor"], ["Dr. Musa", "Doctor"], ["Nurse Amaka", "Nurse in charge"], ["Tobi Ade", "Pharmacist"], ["Zainab Umar", "Lab scientist"]].map(([n, r]) => (
        <div key={n} className="border-b border-border/60 py-3 last:border-0"><Row left={<div className="flex items-center gap-3"><Avatar name={n ?? ""} /><div><div className="text-sm font-semibold">{n}</div><div className="text-xs text-muted-foreground">{r}</div></div></div>} right={<Status s="Active" />} /></div>
      ))}
    </Card>
  );
  if (id === "billing") return (
    <Card title="Plan & billing">
      <div className="rounded-2xl bg-linear-to-br from-primary to-brand-strong p-5 text-primary-foreground shadow-(--shadow-brand)">
        <div className="text-xs font-semibold opacity-80">Current plan</div>
        <div className="mt-1 font-display text-2xl font-extrabold">Enterprise</div>
        <div className="mt-3 text-sm opacity-90">₦1,250,000 / month · renews 1 Jan 2027</div>
      </div>
      <Btn variant="outline" className="mt-4" onClick={() => toast("Billing portal opened")}>Manage billing</Btn>
    </Card>
  );
  return (
    <Card title="Security">
      {Object.entries(secu).map(([k, v]) => <div key={k} className="border-b border-border/60 py-3.5 last:border-0"><Row left={<span className="flex items-center gap-2 text-sm font-medium"><ShieldCheck className="size-4 shrink-0 text-primary" />{k}</span>} right={<Toggle label={k} on={v} onChange={(n) => { setSecu({ ...secu, [k]: n }); toast.success("Security policy updated"); }} />} /></div>)}
    </Card>
  );
}
