import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState, type LinkProps } from "@tanstack/react-router";
import { Download, FileSpreadsheet } from "lucide-react";
import { toast } from "sonner";
import { ResponsiveSheet } from "./sheet";
import { Btn, Field, inputCls } from "./kit";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { exportCsv, exportXlsx, type Table } from "@/lib/exporters";
import { cn } from "@/lib/utils";

export type FieldDef = {
  key: string; label: string;
  type?: "text" | "number" | "select" | "date" | "time" | "textarea" | "email" | "tel";
  options?: readonly string[]; required?: boolean; placeholder?: string; full?: boolean;
};
export type FormValues = Record<string, string>;

// Generic add/edit form in a responsive sheet. Values are strings; callers convert.
export function FormSheet({ open, onOpenChange, title, description, fields, initial, submitLabel = "Save", onSubmit }: {
  open: boolean; onOpenChange: (o: boolean) => void; title: string; description?: string; fields: FieldDef[];
  initial?: FormValues; submitLabel?: string; onSubmit: (v: FormValues) => void;
}) {
  const blank = () => Object.fromEntries(fields.map((f) => [f.key, initial?.[f.key] ?? (f.type === "select" ? (f.options?.[0] ?? "") : "")]));
  const [v, setV] = useState<FormValues>(blank);
  useEffect(() => { if (open) setV(blank()); }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  const submit = () => {
    const missing = fields.find((f) => f.required && !v[f.key]?.trim());
    if (missing) { toast.error(`${missing.label} is required`); return; }
    onSubmit(v);
    onOpenChange(false);
  };
  return (
    <ResponsiveSheet open={open} onOpenChange={onOpenChange} title={title} {...(description ? { description } : {})}
      footer={<><Btn variant="outline" onClick={() => onOpenChange(false)}>Cancel</Btn><Btn onClick={submit}>{submitLabel}</Btn></>}>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <Field key={f.key} label={f.label + (f.required ? " *" : "")} className={cn((f.full || f.type === "textarea") && "sm:col-span-2")}>
            {f.type === "select" ? (
              <select className={inputCls} value={v[f.key] ?? ""} onChange={(e) => setV({ ...v, [f.key]: e.target.value })}>
                {f.options?.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : f.type === "textarea" ? (
              <textarea className={cn(inputCls, "h-24 py-2")} value={v[f.key] ?? ""} placeholder={f.placeholder} onChange={(e) => setV({ ...v, [f.key]: e.target.value })} />
            ) : (
              <input className={inputCls} type={f.type ?? "text"} value={v[f.key] ?? ""} placeholder={f.placeholder} onChange={(e) => setV({ ...v, [f.key]: e.target.value })} />
            )}
          </Field>
        ))}
      </div>
    </ResponsiveSheet>
  );
}

export function ExportMenu({ table, name }: { table: () => Table; name: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Btn variant="outline" size="sm"><Download /> <span className="hidden sm:inline">Export</span></Btn></DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="rounded-xl">
        <DropdownMenuItem onSelect={() => { exportCsv(table(), name); toast.success("CSV downloaded"); }}><Download /> CSV</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => { void exportXlsx(table(), name).then(() => toast.success("Excel file downloaded")); }}><FileSpreadsheet /> Excel (.xlsx)</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// Section tabs that are real routes (e.g. the HR hub).
export function SubNav({ items }: { items: { to: NonNullable<LinkProps["to"]>; label: string; exact?: boolean }[] }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="no-scrollbar -mx-4 mb-5 overflow-x-auto px-4 md:mx-0 md:px-0">
      <div className="flex w-max gap-1 rounded-2xl bg-surface p-1">
        {items.map((i) => {
          const active = i.exact ? path === i.to || path === `${i.to}/` : path.startsWith(i.to);
          return (
            <Link key={i.to} to={i.to} className={cn("press flex h-8 items-center rounded-xl px-3.5 text-[13px] font-semibold whitespace-nowrap", active ? "bg-card text-foreground shadow-(--shadow-soft)" : "text-muted-foreground hover:text-foreground")}>{i.label}</Link>
          );
        })}
      </div>
    </div>
  );
}

export function Stat({ label, value, sub }: { label: string; value: ReactNode; sub?: string }) {
  return (
    <div className="rounded-xl bg-surface px-3 py-2.5">
      <div className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">{label}</div>
      <div className="mt-0.5 font-display text-lg font-bold tabular-nums">{value}</div>
      {sub && <div className="text-[11px] text-muted-foreground">{sub}</div>}
    </div>
  );
}

export function Meter({ value, max = 100, tone = "primary" }: { value: number; max?: number; tone?: "primary" | "success" | "warning" | "danger" }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
      <div className={cn("h-full rounded-full transition-all", tone === "primary" && "bg-primary", tone === "success" && "bg-success", tone === "warning" && "bg-warning", tone === "danger" && "bg-destructive")} style={{ width: `${pct}%` }} />
    </div>
  );
}
