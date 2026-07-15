import type {
  Role,
  Permission,
  TicketStatus,
  TicketPriority,
} from "@/types";

export const ROLE_LABELS: Record<Role, string> = {
  SUPER_ADMIN: "Super Admin",
  AUDITOR: "Auditor",
  ORG_ADMIN: "Organization Admin",
  TEAM_LEAD: "Team Lead",
  AGENT: "Agent",
};

export const ROLES: Role[] = [
  "SUPER_ADMIN",
  "AUDITOR",
  "ORG_ADMIN",
  "TEAM_LEAD",
  "AGENT",
];

// The full permission list the Super Admin can toggle, with friendly labels.
export const PERMISSIONS: { key: Permission; label: string }[] = [
  { key: "ticket.view", label: "View tickets" },
  { key: "ticket.create", label: "Create tickets" },
  { key: "ticket.edit", label: "Edit tickets" },
  { key: "ticket.assign", label: "Assign tickets" },
  { key: "ticket.delete", label: "Delete tickets" },
  { key: "staff.manage", label: "Manage staff" },
  { key: "org.manage", label: "Manage organizations" },
  { key: "analytics.view", label: "View analytics" },
];

export const STATUS_LABELS: Record<TicketStatus, string> = {
  open: "Open",
  in_progress: "In Progress",
  resolved: "Resolved",
  closed: "Closed",
};

export const STATUS_STYLES: Record<TicketStatus, string> = {
  open: "bg-blue-100 text-blue-700 ring-1 ring-inset ring-blue-500/20 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-400/25",
  in_progress:
    "bg-amber-100 text-amber-700 ring-1 ring-inset ring-amber-500/20 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-400/25",
  resolved:
    "bg-green-100 text-green-700 ring-1 ring-inset ring-green-500/20 dark:bg-green-500/15 dark:text-green-300 dark:ring-green-400/25",
  closed:
    "bg-slate-200 text-slate-600 ring-1 ring-inset ring-slate-500/20 dark:bg-slate-500/15 dark:text-slate-300 dark:ring-slate-400/20",
};

export const PRIORITY_LABELS: Record<TicketPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  urgent: "Urgent",
};

export const PRIORITY_STYLES: Record<TicketPriority, string> = {
  low: "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-500/20 dark:bg-slate-500/15 dark:text-slate-300 dark:ring-slate-400/20",
  medium:
    "bg-sky-100 text-sky-700 ring-1 ring-inset ring-sky-500/20 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-400/25",
  high: "bg-orange-100 text-orange-700 ring-1 ring-inset ring-orange-500/20 dark:bg-orange-500/15 dark:text-orange-300 dark:ring-orange-400/25",
  urgent:
    "bg-red-100 text-red-700 ring-1 ring-inset ring-red-500/20 dark:bg-red-500/15 dark:text-red-300 dark:ring-red-400/25",
};

export const STATUSES: TicketStatus[] = [
  "open",
  "in_progress",
  "resolved",
  "closed",
];
export const PRIORITIES: TicketPriority[] = [
  "low",
  "medium",
  "high",
  "urgent",
];
