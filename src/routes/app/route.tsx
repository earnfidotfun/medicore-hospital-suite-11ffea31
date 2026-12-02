import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AppShell } from "@/components/mc/shell";
import { hospitalGroups, hospitalTabs } from "@/components/mc/nav";
import { patients } from "@/lib/mock";

export const Route = createFileRoute("/app")({
  component: HospitalLayout,
});

function HospitalLayout() {
  return (
    <AppShell
      groups={hospitalGroups}
      tabs={hospitalTabs}
      product="Lagoon Specialist · Ikoyi"
      user={{ name: "Kemi Adebayo", role: "Hospital admin" }}
      quick={patients.map((p) => ({ label: p.name, hint: p.mrn, to: "/app/patients/$id", params: { id: p.id } }))}
      notifications={[
        { title: "STAT lab result ready · Tunde Bakare", time: "2 min ago" },
        { title: "Furosemide 40mg is out of stock", time: "18 min ago" },
        { title: "Fatima Lawal joined the televisit waiting room", time: "24 min ago" },
      ]}
    >
      <Outlet />
    </AppShell>
  );
}
