import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mic, MicOff, MonitorUp, PhoneOff, Plus, Video, VideoOff, MessageSquare, FileText } from "lucide-react";
import { toast } from "sonner";
import { Avatar, Btn, Card, PageHeader, Pills, Row, Status } from "@/components/mc/kit";
import { BookAppointmentSheet } from "@/components/mc/forms";
import { televisits as seed, type Televisit } from "@/lib/mock";
import { pageHead } from "@/lib/head";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/televisit")({
  head: () => pageHead("Televisit", "Run secure video consultations with patients."),
  component: TelevisitPage,
});

function TelevisitPage() {
  const [rows, setRows] = useState(seed);
  const [f, setF] = useState<"Today" | "Completed">("Today");
  const [live, setLive] = useState<Televisit | null>(null);
  const [open, setOpen] = useState(false);
  const shown = rows.filter((r) => (f === "Completed" ? r.status === "Completed" : r.status !== "Completed"));
  return (
    <>
      <PageHeader title="Televisit" icon={Video} subtitle="Secure video consults" actions={<Btn onClick={() => setOpen(true)}><Plus /> <span className="hidden sm:inline">Schedule</span></Btn>} />
      <Pills value={f} onChange={setF} className="mb-4" options={[{ value: "Today", label: "Upcoming", count: rows.filter((r) => r.status !== "Completed").length }, { value: "Completed", label: "Completed" }]} />
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((t) => (
          <div key={t.id} className="lift animate-rise rounded-2xl border border-border/70 bg-card p-4 shadow-(--shadow-soft)">
            <Row left={<div className="flex items-center gap-3"><Avatar name={t.patient} /><div className="min-w-0"><div className="truncate text-sm font-semibold">{t.patient}</div><div className="truncate text-xs text-muted-foreground">{t.reason}</div></div></div>} right={<Status s={t.status} />} />
            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground"><span>{t.time} · {t.doctor}</span></div>
            {t.status !== "Completed" && (
              <Btn className="mt-3 w-full" variant={t.status === "Waiting room" ? "primary" : "soft"} onClick={() => { setLive(t); setRows((r) => r.map((x) => (x.id === t.id ? { ...x, status: "Live" } : x))); }}>
                <Video /> {t.status === "Waiting room" ? "Admit & start" : "Start call"}
              </Btn>
            )}
          </div>
        ))}
      </div>
      {live && <CallRoom t={live} onEnd={() => { setRows((r) => r.map((x) => (x.id === live.id ? { ...x, status: "Completed" } : x))); setLive(null); toast.success("Visit completed", { description: "Summary saved to the patient's chart." }); }} />}
      <BookAppointmentSheet open={open} onOpenChange={setOpen} televisit />
    </>
  );
}

function CallRoom({ t, onEnd }: { t: Televisit; onEnd: () => void }) {
  const [mic, setMic] = useState(true);
  const [cam, setCam] = useState(true);
  const [secs, setSecs] = useState(0);
  const [panel, setPanel] = useState(false);
  useEffect(() => { const i = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(i); }, []);
  const time = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;
  const ctl = "press grid size-12 place-items-center rounded-full md:size-14";
  return (
    <div className="fixed inset-0 z-50 flex animate-in fade-in bg-foreground text-background zoom-in-95 duration-300 dark:bg-background dark:text-foreground">
      <div className="relative flex flex-1 flex-col">
        <div className="flex items-center justify-between p-4 md:p-6">
          <div><div className="font-display text-lg font-bold">{t.patient}</div><div className="text-xs opacity-70">{t.reason}</div></div>
          <span className="flex items-center gap-2 rounded-full bg-destructive px-3 py-1 text-xs font-bold text-destructive-foreground"><span className="size-2 animate-pulse rounded-full bg-current" />{time}</span>
        </div>
        <div className="grid flex-1 place-items-center">
          <div className="grid size-40 place-items-center rounded-full bg-primary/30 ring-8 ring-primary/10 md:size-56"><Avatar name={t.patient} className="size-28 text-3xl md:size-40" /></div>
        </div>
        <div className="absolute right-4 bottom-28 h-40 w-28 overflow-hidden rounded-2xl bg-primary/40 ring-2 ring-background/20 md:right-6 md:h-48 md:w-36">
          <div className="grid h-full place-items-center text-xs font-semibold">{cam ? "You" : "Camera off"}</div>
        </div>
        <div className="pb-safe flex items-center justify-center gap-3 p-6">
          <button className={cn(ctl, mic ? "bg-background/15" : "bg-background text-foreground")} onClick={() => setMic(!mic)} aria-label="Mic">{mic ? <Mic /> : <MicOff />}</button>
          <button className={cn(ctl, cam ? "bg-background/15" : "bg-background text-foreground")} onClick={() => setCam(!cam)} aria-label="Camera">{cam ? <Video /> : <VideoOff />}</button>
          <button className={cn(ctl, "hidden bg-background/15 md:grid")} onClick={() => toast("Screen sharing started")} aria-label="Share"><MonitorUp /></button>
          <button className={cn(ctl, "bg-background/15")} onClick={() => setPanel(!panel)} aria-label="Notes"><FileText /></button>
          <button className={cn(ctl, "w-20 bg-destructive text-destructive-foreground md:w-24")} onClick={onEnd} aria-label="End call"><PhoneOff /></button>
        </div>
      </div>
      {panel && (
        <aside className="absolute inset-x-0 bottom-0 max-h-[60dvh] animate-in rounded-t-3xl bg-card p-5 text-card-foreground slide-in-from-bottom md:static md:max-h-none md:w-96 md:rounded-none md:slide-in-from-right">
          <Card title="Visit notes" pad className="border-0 shadow-none">
            <textarea rows={8} placeholder="Subjective, assessment, plan…" className="w-full rounded-xl border border-input bg-background p-3 text-sm outline-hidden focus:ring-3 focus:ring-ring/20" />
            <Btn variant="soft" className="mt-3 w-full" onClick={() => toast.success("e-Prescription drafted")}><MessageSquare /> Draft prescription</Btn>
          </Card>
        </aside>
      )}
    </div>
  );
}
