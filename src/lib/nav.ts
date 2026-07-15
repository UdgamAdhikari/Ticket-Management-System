import {
  LayoutDashboard,
  Ticket,
  Building2,
  Users,
  BarChart3,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { Permission } from "@/types";

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  // If set, the item only shows when the user has this permission.
  permission?: Permission;
  // If set, only the Super Admin sees the item.
  superAdminOnly?: boolean;
}

// Navigation is generated from this list and filtered by permissions,
// so hiding a menu item is driven by the same source of truth as everything else.
export const NAV_ITEMS: NavItem[] = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/tickets", label: "Tickets", icon: Ticket, permission: "ticket.view" },
  { to: "/organizations", label: "Organizations", icon: Building2 },
  { to: "/staff", label: "Staff", icon: Users },
  { to: "/analytics", label: "Analytics", icon: BarChart3, permission: "analytics.view" },
  { to: "/permissions", label: "Permissions", icon: ShieldCheck, superAdminOnly: true },
];
