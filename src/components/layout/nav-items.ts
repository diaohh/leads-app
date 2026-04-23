import type { IconType } from "react-icons";
import { FiBarChart2, FiCpu, FiUsers } from "react-icons/fi";

export type NavItem = {
  href: string;
  label: string;
  icon: IconType;
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/leads", label: "Leads", icon: FiUsers },
  { href: "/dashboard", label: "Dashboard", icon: FiBarChart2 },
  { href: "/ai-summary", label: "Resumen IA", icon: FiCpu },
];
