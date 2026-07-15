// All roles supported by the app.
export type Role =
  | "SUPER_ADMIN"
  | "AUDITOR"
  | "ORG_ADMIN"
  | "TEAM_LEAD"
  | "AGENT";

// Every action that can be turned on/off per role.
// This is the full list the Super Admin can manage.
export type Permission =
  | "ticket.view"
  | "ticket.create"
  | "ticket.edit"
  | "ticket.assign"
  | "ticket.delete"
  | "staff.manage"
  | "org.manage"
  | "analytics.view";

// How much data a role can reach.
// PLATFORM  -> every organization
// ORGANIZATION -> only their own organization
// ASSIGNED  -> only tickets assigned to them (inside their org)
export type Scope = "PLATFORM" | "ORGANIZATION" | "ASSIGNED";

// The editable permission model: for each role, which permissions are on.
export type PermissionMatrix = Record<Role, Record<Permission, boolean>>;

export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";
export type TicketPriority = "low" | "medium" | "high" | "urgent";

export interface Organization {
  id: string;
  name: string;
  industry: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  // Platform users (Super Admin / Auditor) are not tied to one org.
  orgId: string | null;
}

export interface Ticket {
  id: string;
  orgId: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  assigneeId: string | null;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

// Shape used by the create/edit ticket form.
export type TicketInput = Pick<
  Ticket,
  "title" | "description" | "status" | "priority" | "assigneeId"
>;
