import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AppShell } from "@/components/mc/shell";
import { platformGroups, platformTabs } from "@/components/mc/nav";
import { tenants } from "@/lib/mock";

export const Route = createFileRoute("/platform")({
  component: PlatformLayout,
});

function PlatformLayout() {
  return (
    <AppShell
      groups={platformGroups}
      tabs={platformTabs}
      product="Platform control"
      user={{ name: "Ops Admin", role: "System admin" }}
      quick={tenants.map((t) => ({ label: t.name, hint: t.city, to: "/platform/hospitals/$id", params: { id: t.id } }))}
      notifications={[
        { title: "Job queue latency above 400ms", time: "5 min ago" },
        { title: "Unity Children's invoice is 14 days overdue", time: "1 h ago" },
        { title: "New trial: Harbor Eye Centre", time: "Yesterday" },
      ]}
    >
      <Outlet />
    </AppShell>
  );
}
