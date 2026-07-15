import type { Role, Scope, User, Ticket, Organization } from "@/types";

// Each role maps to one data scope. This is the only place that decides
// "how far can this role see", so org isolation is defined in a single spot.
export const ROLE_SCOPE: Record<Role, Scope> = {
  SUPER_ADMIN: "PLATFORM",
  AUDITOR: "PLATFORM",
  ORG_ADMIN: "ORGANIZATION",
  TEAM_LEAD: "ORGANIZATION",
  AGENT: "ASSIGNED",
};

export function scopeOf(user: User): Scope {
  return ROLE_SCOPE[user.role];
}

export function isPlatformUser(user: User): boolean {
  return scopeOf(user) === "PLATFORM";
}

// The org a new record should belong to.
// Platform users use whichever org they have selected; everyone else uses theirs.
export function effectiveOrgId(
  user: User,
  activeOrgId: string | null
): string | null {
  return isPlatformUser(user) ? activeOrgId : user.orgId;
}

// Organizations this user is allowed to see.
export function visibleOrgIds(user: User, allOrgs: Organization[]): string[] {
  if (isPlatformUser(user)) return allOrgs.map((o) => o.id);
  return user.orgId ? [user.orgId] : [];
}

export function canAccessOrg(user: User, orgId: string): boolean {
  if (isPlatformUser(user)) return true;
  return user.orgId === orgId;
}

// Reduce a full ticket list to only what the user may see.
// Platform users can additionally narrow to one selected org.
export function scopeTickets(
  user: User,
  allTickets: Ticket[],
  activeOrgId: string | null
): Ticket[] {
  switch (scopeOf(user)) {
    case "PLATFORM":
      return activeOrgId
        ? allTickets.filter((t) => t.orgId === activeOrgId)
        : allTickets;
    case "ORGANIZATION":
      return allTickets.filter((t) => t.orgId === user.orgId);
    case "ASSIGNED":
      return allTickets.filter(
        (t) => t.orgId === user.orgId && t.assigneeId === user.id
      );
  }
}

export function canAccessTicket(user: User, ticket: Ticket): boolean {
  switch (scopeOf(user)) {
    case "PLATFORM":
      return true;
    case "ORGANIZATION":
      return ticket.orgId === user.orgId;
    case "ASSIGNED":
      return ticket.orgId === user.orgId && ticket.assigneeId === user.id;
  }
}

// Staff a user may see, following the same org rules.
export function scopeUsers(
  user: User,
  allUsers: User[],
  activeOrgId: string | null
): User[] {
  if (isPlatformUser(user)) {
    return activeOrgId
      ? allUsers.filter((u) => u.orgId === activeOrgId)
      : allUsers;
  }
  return allUsers.filter((u) => u.orgId === user.orgId);
}
