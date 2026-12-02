import { Activity, BarChart3, Building2, CalendarDays, CreditCard, FlaskConical, HeartPulse, LayoutDashboard, Network, Pill, Plug, Server, Settings, Stethoscope, Users, Video, Wallet, Layers } from "lucide-react";
import type { NavGroup, NavItem } from "./shell";

export const hospitalGroups: NavGroup[] = [
  { label: "Overview", items: [
    { to: "/app", label: "Dashboard", icon: LayoutDashboard, exact: true },
    { to: "/app/analytics", label: "Analytics", icon: BarChart3 },
    { to: "/app/finance", label: "Income & expense", icon: Wallet },
  ] },
  { label: "Care", items: [
    { to: "/app/patients", label: "Patients", icon: Users },
    { to: "/app/appointments", label: "Appointments", icon: CalendarDays },
    { to: "/app/televisit", label: "Televisit", icon: Video },
    { to: "/app/nursing", label: "Nursing", icon: HeartPulse },
    { to: "/app/lab", label: "Laboratory", icon: FlaskConical },
    { to: "/app/pharmacy", label: "Pharmacy", icon: Pill },
  ] },
  { label: "System", items: [
    { to: "/app/integrations", label: "Integration Hub", icon: Plug },
    { to: "/app/interop", label: "Interoperability", icon: Network },
    { to: "/app/settings", label: "Settings", icon: Settings },
  ] },
];
export const hospitalTabs: NavItem[] = [
  { to: "/app", label: "Home", icon: LayoutDashboard, exact: true },
  { to: "/app/patients", label: "Patients", icon: Users },
  { to: "/app/appointments", label: "Schedule", icon: CalendarDays },
  { to: "/app/nursing", label: "Wards", icon: Stethoscope },
];

export const platformGroups: NavGroup[] = [
  { label: "Platform", items: [
    { to: "/platform", label: "Overview", icon: Activity, exact: true },
    { to: "/platform/hospitals", label: "Hospitals", icon: Building2 },
    { to: "/platform/revenue", label: "Revenue", icon: CreditCard },
    { to: "/platform/plans", label: "Plans", icon: Layers },
    { to: "/platform/system", label: "System health", icon: Server },
  ] },
];
export const platformTabs: NavItem[] = platformGroups[0]!.items.slice(0, 4);
