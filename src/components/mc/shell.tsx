import { useEffect, useState, type ReactNode } from "react";
import { Link, useNavigate, useRouterState, type LinkProps } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import { Bell, ChevronsLeft, Grid2x2, LogOut, Moon, Search, Sun, UserRound } from "lucide-react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Avatar } from "./kit";
import logoDark from "@/assets/logo-dark.png.asset.json";
import logoLight from "@/assets/logo-light.png.asset.json";
import icon from "@/assets/icon.png.asset.json";

export type NavItem = { to: NonNullable<LinkProps["to"]>; label: string; icon: LucideIcon; exact?: boolean };
export type NavGroup = { label: string; items: NavItem[] };
export type QuickLink = { label: string; hint?: string; to: NonNullable<LinkProps["to"]>; params?: Record<string, string> };

function isActive(path: string, item: NavItem) {
  return item.exact ? path === item.to || path === `${item.to}/` : path.startsWith(item.to);
}

export function AppShell({ groups, tabs, product, user, quick = [], notifications, children }: {
  groups: NavGroup[]; tabs: NavItem[]; product: string; user: { name: string; role: string }; quick?: QuickLink[]; notifications: { title: string; time: string }[]; children: ReactNode;
}) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [cmd, setCmd] = useState(false);
  const [more, setMore] = useState(false);
  const [dark, setDark] = useState(false);
  const all = groups.flatMap((g) => g.items);
  const current = [...all].sort((a, b) => b.to.length - a.to.length).find((i) => isActive(path, i));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmd((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  useEffect(() => setMore(false), [path]);

  return (
    <div className="min-h-dvh bg-background">
      {/* Desktop sidebar */}
      <aside className={cn("fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] lg:flex", collapsed ? "w-[76px]" : "w-64")}>
        <div className="flex h-16 items-center gap-2 px-4">
          {collapsed ? (
            <img src={icon.url} alt="Medicore" className="mx-auto size-9" />
          ) : (
            <>
              <img src={logoDark.url} alt="Medicore" className="h-9 w-auto dark:hidden" />
              <img src={logoLight.url} alt="Medicore" className="hidden h-9 w-auto dark:block" />
            </>
          )}
        </div>
        {!collapsed && <div className="mx-4 mb-2 rounded-xl bg-brand-soft px-3 py-2 text-[11px] font-bold tracking-wider text-primary uppercase">{product}</div>}
        <nav className="no-scrollbar flex-1 overflow-y-auto px-3 pb-4">
          {groups.map((g) => (
            <div key={g.label} className="mt-4">
              {!collapsed && <div className="mb-1.5 px-3 text-[10.5px] font-bold tracking-[0.12em] text-muted-foreground/80 uppercase">{g.label}</div>}
              {g.items.map((it) => {
                const active = current?.to === it.to;
                return (
                  <Link key={it.to} to={it.to} title={it.label} className={cn("press group relative mb-0.5 flex h-10 items-center gap-3 rounded-xl px-3 text-[13.5px] font-medium", collapsed && "justify-center px-0", active ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold" : "text-sidebar-foreground hover:bg-sidebar-accent/60")}>
                    {active && <span className="absolute top-2 bottom-2 left-0 w-[3px] rounded-r-full bg-primary" />}
                    <it.icon className={cn("size-[18px] shrink-0 transition-transform group-hover:scale-110", active && "text-primary")} />
                    {!collapsed && <span className="truncate">{it.label}</span>}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        <button onClick={() => setCollapsed((c) => !c)} className="press m-3 flex h-10 items-center justify-center gap-2 rounded-xl text-[13px] text-muted-foreground hover:bg-sidebar-accent">
          <ChevronsLeft className={cn("size-4 transition-transform duration-300", collapsed && "rotate-180")} />
          {!collapsed && "Collapse"}
        </button>
      </aside>

      <div className={cn("transition-[padding] duration-300 ease-[cubic-bezier(.2,.8,.2,1)]", collapsed ? "lg:pl-[76px]" : "lg:pl-64")}>
        {/* Top bar */}
        <header className="glass sticky top-0 z-20 border-b border-border/60">
          <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-3 px-4 md:h-16 md:px-6">
            <img src={icon.url} alt="Medicore" className="size-8 lg:hidden" />
            <div className="min-w-0 flex-1 truncate font-display text-[15px] font-bold lg:hidden">{current?.label ?? product}</div>
            <button onClick={() => setCmd(true)} className="press hidden h-10 w-full max-w-md items-center gap-2 rounded-xl border border-border bg-card px-3 text-sm text-muted-foreground hover:border-primary/40 lg:flex">
              <Search className="size-4" /> Search patients, pages, actions…
              <kbd className="ml-auto rounded-md border border-border bg-muted px-1.5 py-0.5 text-[10px] font-semibold">⌘K</kbd>
            </button>
            <div className="ml-auto flex items-center gap-1">
              <button onClick={() => setCmd(true)} aria-label="Search" className="press grid size-10 place-items-center rounded-xl text-muted-foreground hover:bg-muted lg:hidden"><Search className="size-[18px]" /></button>
              <button onClick={() => setDark((d) => !d)} aria-label="Toggle theme" className="press grid size-10 place-items-center rounded-xl text-muted-foreground hover:bg-muted">
                {dark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
              </button>
              <Popover>
                <PopoverTrigger aria-label="Notifications" className="press relative grid size-10 place-items-center rounded-xl text-muted-foreground hover:bg-muted">
                  <Bell className="size-[18px]" />
                  <span className="absolute top-2 right-2 size-2 rounded-full bg-destructive ring-2 ring-background" />
                </PopoverTrigger>
                <PopoverContent align="end" className="w-80 rounded-2xl p-2">
                  <div className="px-2 py-1.5 text-sm font-bold">Notifications</div>
                  {notifications.map((n) => (
                    <div key={n.title} className="rounded-xl px-2 py-2 hover:bg-muted">
                      <div className="text-[13px] font-medium">{n.title}</div>
                      <div className="text-[11px] text-muted-foreground">{n.time}</div>
                    </div>
                  ))}
                </PopoverContent>
              </Popover>
              <DropdownMenu>
                <DropdownMenuTrigger className="press ml-1 flex items-center gap-2 rounded-xl p-1 hover:bg-muted md:pr-3">
                  <Avatar name={user.name} className="size-8" />
                  <span className="hidden text-left md:block">
                    <span className="block text-[13px] leading-tight font-semibold">{user.name}</span>
                    <span className="block text-[11px] leading-tight text-muted-foreground">{user.role}</span>
                  </span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52 rounded-xl">
                  <DropdownMenuLabel>{user.name}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem><UserRound /> Profile</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => navigate({ to: "/" })}><LogOut /> Switch workspace</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        <main key={path} className="animate-rise mx-auto max-w-[1440px] px-4 pt-5 pb-28 md:px-6 md:pt-7 lg:pb-12">{children}</main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="glass pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-border/60 lg:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-5 px-2 pt-1.5">
          {tabs.map((t) => {
            const active = current?.to === t.to;
            return (
              <Link key={t.to} to={t.to} className="press flex flex-col items-center gap-0.5 py-1">
                <span className={cn("grid h-8 w-14 place-items-center rounded-full transition-all duration-300", active ? "bg-brand-soft text-primary" : "text-muted-foreground")}>
                  <t.icon className={cn("size-[20px] transition-transform duration-300", active && "scale-110")} />
                </span>
                <span className={cn("text-[10.5px] font-semibold", active ? "text-primary" : "text-muted-foreground")}>{t.label}</span>
              </Link>
            );
          })}
          <button onClick={() => setMore(true)} className="press flex flex-col items-center gap-0.5 py-1">
            <span className={cn("grid h-8 w-14 place-items-center rounded-full", more ? "bg-brand-soft text-primary" : "text-muted-foreground")}><Grid2x2 className="size-[20px]" /></span>
            <span className="text-[10.5px] font-semibold text-muted-foreground">More</span>
          </button>
        </div>
      </nav>

      <Drawer open={more} onOpenChange={setMore}>
        <DrawerContent className="max-h-[85dvh] rounded-t-3xl">
          <DrawerHeader className="text-left"><DrawerTitle className="font-display text-lg font-bold">All modules</DrawerTitle></DrawerHeader>
          <div className="pb-safe overflow-y-auto px-4">
            {groups.map((g) => (
              <div key={g.label} className="mb-4">
                <div className="mb-2 text-[11px] font-bold tracking-wider text-muted-foreground uppercase">{g.label}</div>
                <div className="grid grid-cols-4 gap-2">
                  {g.items.map((it) => (
                    <Link key={it.to} to={it.to} className="press flex flex-col items-center gap-1.5 rounded-2xl p-2 text-center active:bg-muted">
                      <span className={cn("grid size-12 place-items-center rounded-2xl", current?.to === it.to ? "bg-primary text-primary-foreground" : "bg-brand-soft text-primary")}><it.icon className="size-5" /></span>
                      <span className="text-[11px] leading-tight font-medium">{it.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </DrawerContent>
      </Drawer>

      <CommandDialog open={cmd} onOpenChange={setCmd}>
        <CommandInput placeholder="Search patients, pages, actions…" />
        <CommandList>
          <CommandEmpty>No results.</CommandEmpty>
          <CommandGroup heading="Go to">
            {all.map((it) => (
              <CommandItem key={it.to} onSelect={() => { setCmd(false); navigate({ to: it.to }); }}>
                <it.icon /> {it.label}
              </CommandItem>
            ))}
          </CommandGroup>
          {quick.length > 0 && (
            <CommandGroup heading="Records">
              {quick.map((q) => (
                <CommandItem key={q.label} onSelect={() => { setCmd(false); navigate({ to: q.to, params: q.params } as never); }}>
                  {q.label}
                  {q.hint && <span className="ml-auto text-xs text-muted-foreground">{q.hint}</span>}
                </CommandItem>
              ))}
            </CommandGroup>
          )}
        </CommandList>
      </CommandDialog>
    </div>
  );
}
