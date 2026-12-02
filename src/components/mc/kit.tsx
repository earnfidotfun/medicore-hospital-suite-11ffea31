import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageHeader({ title, subtitle, icon: Icon, actions }: { title: string; subtitle?: string; icon?: LucideIcon; actions?: ReactNode }) {
  return (
    <header className="mb-5 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 md:mb-7">
      <div className="min-w-0">
        <h1 className="flex items-center gap-2.5 truncate text-[1.6rem] font-extrabold leading-tight md:text-[1.85rem]">
          {Icon && (
            <span className="hidden size-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-primary md:grid">
              <Icon className="size-[18px]" />
            </span>
          )}
          <span className="truncate">{title}</span>
        </h1>
        {subtitle && <p className="mt-1 truncate text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </header>
  );
}

export function Btn({ children, variant = "primary", size = "md", className, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "soft" | "ghost" | "outline" | "danger"; size?: "sm" | "md" | "icon" }) {
  return (
    <button
      {...rest}
      className={cn(
        "press inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl font-semibold outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4",
        size === "sm" && "h-9 px-3 text-[13px]",
        size === "md" && "h-10 px-4 text-sm",
        size === "icon" && "size-10",
        variant === "primary" && "bg-primary text-primary-foreground shadow-(--shadow-brand) hover:bg-brand-strong",
        variant === "soft" && "bg-brand-soft text-accent-foreground hover:bg-accent",
        variant === "ghost" && "text-muted-foreground hover:bg-muted hover:text-foreground",
        variant === "outline" && "border border-border bg-card text-foreground hover:bg-muted",
        variant === "danger" && "bg-destructive text-destructive-foreground hover:opacity-90",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Card({ children, className, title, action, pad = true }: { children: ReactNode; className?: string; title?: string; action?: ReactNode; pad?: boolean }) {
  return (
    <section className={cn("rounded-2xl border border-border/70 bg-card shadow-(--shadow-soft)", className)}>
      {title && (
        <div className="flex items-center justify-between gap-2 px-5 pt-4 pb-1">
          <h2 className="truncate text-[15px] font-bold">{title}</h2>
          {action}
        </div>
      )}
      <div className={cn(pad && "p-5", title && pad && "pt-3")}>{children}</div>
    </section>
  );
}

const tones = {
  brand: "bg-brand-soft text-primary",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-destructive",
  info: "bg-info-soft text-info",
  muted: "bg-muted text-muted-foreground",
} as const;
export type Tone = keyof typeof tones;

export function Kpi({ label, value, icon: Icon, tone = "brand", trend, className }: { label: string; value: string; icon: LucideIcon; tone?: Tone; trend?: { v: string; up: boolean }; className?: string }) {
  return (
    <div className={cn("lift animate-rise rounded-2xl border border-border/70 bg-card p-4 shadow-(--shadow-soft) md:p-5", className)}>
      <div className="flex items-start justify-between gap-2">
        <span className={cn("grid size-10 place-items-center rounded-xl", tones[tone])}>
          <Icon className="size-5" />
        </span>
        {trend && (
          <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", trend.up ? "bg-success-soft text-success" : "bg-danger-soft text-destructive")}>
            {trend.up ? "↑" : "↓"} {trend.v}
          </span>
        )}
      </div>
      <div className="mt-3 truncate font-display text-2xl font-extrabold tracking-tight md:text-[1.7rem]">{value}</div>
      <div className="mt-0.5 truncate text-[13px] text-muted-foreground">{label}</div>
    </div>
  );
}

const statusTone: Record<string, Tone> = {
  Active: "success", Done: "success", Dispensed: "success", Delivered: "success", Given: "success", Paid: "success", Operational: "success", Stable: "success", Completed: "success", Connected: "success", Income: "success", Discharged: "muted",
  Waiting: "warning", "Waiting room": "warning", Trial: "info", Queued: "warning", Due: "warning", "Partially filled": "warning", Degraded: "warning", Watch: "warning", "Past due": "warning", Urgent: "warning",
  Critical: "danger", Failed: "danger", "Out of stock": "danger", Overdue: "danger", Suspended: "danger", Down: "danger", "No-show": "danger", STAT: "danger", Expense: "danger",
  Admitted: "brand", "In consult": "brand", "In progress": "brand", Live: "brand", "Checked in": "info", New: "info", Booked: "muted", Upcoming: "info", "To Do": "muted", Held: "muted", Outpatient: "info", Routine: "muted",
};
export function Status({ s, className }: { s: string; className?: string }) {
  const t = statusTone[s] ?? "muted";
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold whitespace-nowrap", tones[t], className)}>
      <span className="size-1.5 rounded-full bg-current" />
      {s}
    </span>
  );
}

export function Pills<T extends string>({ value, onChange, options, className }: { value: T; onChange: (v: T) => void; options: { value: T; label: string; count?: number }[]; className?: string }) {
  return (
    <div className={cn("no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 md:mx-0 md:px-0", className)}>
      <div className="flex gap-1 rounded-2xl bg-surface p-1">
        {options.map((o) => (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className={cn(
              "press flex h-8 items-center gap-1.5 rounded-xl px-3.5 text-[13px] font-semibold whitespace-nowrap",
              value === o.value ? "bg-card text-foreground shadow-(--shadow-soft)" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {o.label}
            {o.count !== undefined && (
              <span className={cn("rounded-md px-1.5 text-[11px]", value === o.value ? "bg-brand-soft text-primary" : "bg-muted")}>{o.count}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SearchBox({ value, onChange, placeholder = "Search…", className }: { value: string; onChange: (v: string) => void; placeholder?: string; className?: string }) {
  return (
    <label className={cn("flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-3 transition-shadow focus-within:border-primary/50 focus-within:ring-3 focus-within:ring-ring/20", className)}>
      <Search className="size-4 shrink-0 text-muted-foreground" />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="min-w-0 flex-1 bg-transparent text-sm outline-hidden placeholder:text-muted-foreground" />
    </label>
  );
}

export function Avatar({ name, className }: { name: string; className?: string }) {
  const initials = name.replace("Dr. ", "").split(" ").map((p) => p[0] ?? "").slice(0, 2).join("");
  const hue = [...name].reduce((a, c) => a + c.charCodeAt(0), 0) % 5;
  const bg = ["bg-brand-soft text-primary", "bg-info-soft text-info", "bg-success-soft text-success", "bg-warning-soft text-warning", "bg-danger-soft text-destructive"][hue];
  return <span className={cn("grid size-9 shrink-0 place-items-center rounded-full text-[12px] font-bold", bg, className)}>{initials}</span>;
}

export type Col<T> = { key: string; header: string; cell: (r: T) => ReactNode; className?: string };
export function DataList<T extends { id: string }>({ rows, cols, mobile, onRow, empty = "Nothing here yet" }: { rows: T[]; cols: Col<T>[]; mobile: (r: T) => ReactNode; onRow?: (r: T) => void; empty?: string }) {
  if (!rows.length) return <Empty text={empty} />;
  return (
    <>
      <div className="hidden overflow-hidden rounded-2xl border border-border/70 bg-card shadow-(--shadow-soft) md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/70 bg-surface/60">
              {cols.map((c) => (
                <th key={c.key} className={cn("px-4 py-3 text-left text-[11px] font-semibold tracking-wider text-muted-foreground uppercase", c.className)}>{c.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} onClick={onRow ? () => onRow(r) : undefined} className={cn("border-b border-border/50 transition-colors last:border-0", onRow && "cursor-pointer hover:bg-brand-soft/50")}>
                {cols.map((c) => (
                  <td key={c.key} className={cn("px-4 py-3.5 align-middle", c.className)}>{c.cell(r)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="overflow-hidden rounded-2xl border border-border/70 bg-card md:hidden">
        {rows.map((r) => (
          <div key={r.id} onClick={onRow ? () => onRow(r) : undefined} className={cn("border-b border-border/50 px-4 py-3.5 last:border-0", onRow && "press cursor-pointer active:bg-muted")}>
            {mobile(r)}
          </div>
        ))}
      </div>
    </>
  );
}

export function Empty({ text }: { text: string }) {
  return <div className="rounded-2xl border border-dashed border-border bg-card/50 px-6 py-12 text-center text-sm text-muted-foreground">{text}</div>;
}

export function Field({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-[12.5px] font-semibold text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
export const inputCls = "h-11 w-full rounded-xl border border-input bg-card px-3 text-sm outline-hidden transition-shadow focus:border-primary/60 focus:ring-3 focus:ring-ring/20 md:h-10";

export function Row({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
      <div className="min-w-0">{left}</div>
      <div className="shrink-0">{right}</div>
    </div>
  );
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <button role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)} className={cn("relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300", on ? "bg-primary" : "bg-input")}>
      <span className={cn("absolute top-1 left-1 size-5 rounded-full bg-card shadow-md transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)]", on && "translate-x-5")} />
    </button>
  );
}
