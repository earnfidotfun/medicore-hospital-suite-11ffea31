import { useStored } from "./store";

export const ROLES = {
  owner: { label: "Hospital Owner", name: "Kemi Adebayo" },
  cmo: { label: "Chief Medical Officer", name: "Dr. Tolu Bello" },
  nurse: { label: "Staff Nurse", name: "Nurse Amaka Obi" },
  pharmacist: { label: "Pharmacist", name: "Pharm. Ade Musa" },
  labtech: { label: "Lab Technician", name: "Chidi Okon" },
  cashier: { label: "Cashier", name: "Halima Yusuf" },
  receptionist: { label: "Receptionist", name: "Ruth Eze" },
} as const;
export type Role = keyof typeof ROLES;
export const ROLE_KEYS = Object.keys(ROLES) as Role[];

// Module areas -> which roles may open them. Owner sees everything.
export const ACCESS: Record<string, Role[]> = {
  frontdesk: ["owner", "cmo", "nurse", "receptionist"],
  clinical: ["owner", "cmo", "nurse"],
  emr: ["owner", "cmo", "nurse", "receptionist", "labtech", "pharmacist"],
  inpatient: ["owner", "cmo", "nurse"],
  lab: ["owner", "cmo", "labtech"],
  pharmacy: ["owner", "cmo", "pharmacist"],
  hr: ["owner", "cmo"],
  finance: ["owner", "cashier"],
  billing: ["owner", "cashier", "receptionist"],
  ops: ["owner", "cmo", "nurse"],
  comms: ["owner", "cmo", "nurse", "pharmacist", "labtech", "cashier", "receptionist"],
  website: ["owner"],
  analytics: ["owner", "cmo"],
  admin: ["owner"],
};
export const can = (role: Role, area: string) => role === "owner" || (ACCESS[area]?.includes(role) ?? true);

export function useRole() {
  const [role, setRole] = useStored<Role>("role", "owner");
  return { role, setRole, info: ROLES[role] };
}
