import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, ShieldCheck } from "lucide-react";
import logoDark from "@/assets/logo-dark.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Medicore HMS — Choose your workspace" },
      { name: "description", content: "Open the Medicore hospital workspace or the platform control centre." },
      { property: "og:title", content: "Medicore HMS" },
      { property: "og:description", content: "Hospital management for modern care teams." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const items = [
    { to: "/app" as const, icon: Building2, title: "Hospital workspace", desc: "Patients, clinical care, finance and operations for Lagoon Specialist Hospital.", tag: "Hospital admin" },
    { to: "/platform" as const, icon: ShieldCheck, title: "Platform control", desc: "Hospitals, subscriptions, revenue and system health across Medicore.", tag: "System admin" },
  ];
  return (
    <div className="relative grid min-h-dvh place-items-center overflow-hidden bg-background px-5 py-12">
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[640px] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
      <div className="relative w-full max-w-3xl animate-rise">
        <img src={logoDark.url} alt="Medicore App" className="mx-auto h-14 w-auto" />
        <h1 className="mt-8 text-center text-3xl font-extrabold md:text-4xl">Welcome back</h1>
        <p className="mt-2 text-center text-muted-foreground">Choose where you want to work today.</p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {items.map((it) => (
            <Link key={it.to} to={it.to} className="press lift group rounded-3xl border border-border/70 bg-card p-6 shadow-(--shadow-soft)">
              <span className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-(--shadow-brand)"><it.icon className="size-6" /></span>
              <div className="mt-5 text-[11px] font-bold tracking-wider text-primary uppercase">{it.tag}</div>
              <div className="mt-1 font-display text-xl font-bold">{it.title}</div>
              <p className="mt-1.5 text-sm text-muted-foreground">{it.desc}</p>
              <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-primary">Open <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
