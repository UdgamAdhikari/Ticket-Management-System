import type {
  Organization,
  User,
  Ticket,
  PermissionMatrix,
} from "@/types";

export const organizations: Organization[] = [
  { id: "org-north", name: "Sagarmatha Logistics", industry: "Logistics" },
  { id: "org-acme", name: "Himalayan Cloud", industry: "SaaS" },
  { id: "org-globe", name: "Annapurna Retail", industry: "Retail" },
];

export const users: User[] = [
  // Platform users (not tied to a single org).
  { id: "u-super", name: "Sabina Shrestha", email: "super@fielddesk.com.np", role: "SUPER_ADMIN", orgId: null },
  { id: "u-audit", name: "Anil Adhikari", email: "auditor@fielddesk.com.np", role: "AUDITOR", orgId: null },

  // Sagarmatha Logistics
  { id: "u-north-admin", name: "Nabin Karki", email: "nabin@sagarmatha.com.np", role: "ORG_ADMIN", orgId: "org-north" },
  { id: "u-north-lead", name: "Nisha Gurung", email: "nisha@sagarmatha.com.np", role: "TEAM_LEAD", orgId: "org-north" },
  { id: "u-north-agent", name: "Niraj Tamang", email: "niraj@sagarmatha.com.np", role: "AGENT", orgId: "org-north" },

  // Himalayan Cloud
  { id: "u-acme-admin", name: "Aarati Thapa", email: "aarati@himalayancloud.com.np", role: "ORG_ADMIN", orgId: "org-acme" },
  { id: "u-acme-lead", name: "Ashish Rai", email: "ashish@himalayancloud.com.np", role: "TEAM_LEAD", orgId: "org-acme" },
  { id: "u-acme-agent", name: "Anish Magar", email: "anish@himalayancloud.com.np", role: "AGENT", orgId: "org-acme" },

  // Annapurna Retail
  { id: "u-globe-admin", name: "Gita Poudel", email: "gita@annapurna.com.np", role: "ORG_ADMIN", orgId: "org-globe" },
  { id: "u-globe-agent", name: "Gopal Bhandari", email: "gopal@annapurna.com.np", role: "AGENT", orgId: "org-globe" },
];

export const tickets: Ticket[] = [
  // Sagarmatha Logistics
  { id: "t-1001", orgId: "org-north", title: "Delivery van GPS offline", description: "Fleet vehicle Ba-2-Kha-1234 stopped reporting its location near Koteshwor this morning.", status: "open", priority: "high", assigneeId: "u-north-agent", createdBy: "u-north-lead", createdAt: "2026-07-01T09:00:00Z", updatedAt: "2026-07-02T10:00:00Z" },
  { id: "t-1002", orgId: "org-north", title: "Warehouse scanner not syncing", description: "Handheld scanners at the Balkhu warehouse fail to sync inventory counts.", status: "in_progress", priority: "medium", assigneeId: "u-north-agent", createdBy: "u-north-admin", createdAt: "2026-07-03T11:30:00Z", updatedAt: "2026-07-05T08:15:00Z" },
  { id: "t-1003", orgId: "org-north", title: "Driver app crash on login", description: "Several drivers in Kathmandu report the mobile app crashes right after login.", status: "open", priority: "urgent", assigneeId: null, createdBy: "u-north-lead", createdAt: "2026-07-06T14:00:00Z", updatedAt: "2026-07-06T14:00:00Z" },
  { id: "t-1004", orgId: "org-north", title: "Monthly report export empty", description: "Exported delivery report for Ashar returns an empty file.", status: "resolved", priority: "low", assigneeId: "u-north-lead", createdBy: "u-north-admin", createdAt: "2026-06-20T10:00:00Z", updatedAt: "2026-06-28T16:00:00Z" },

  // Himalayan Cloud
  { id: "t-2001", orgId: "org-acme", title: "API rate limit too aggressive", description: "Customers on the Pro plan hit rate limits far too early.", status: "in_progress", priority: "high", assigneeId: "u-acme-agent", createdBy: "u-acme-lead", createdAt: "2026-07-02T09:45:00Z", updatedAt: "2026-07-04T12:00:00Z" },
  { id: "t-2002", orgId: "org-acme", title: "Khalti payment shows wrong amount", description: "Some customers see an incorrect amount during Khalti checkout.", status: "open", priority: "urgent", assigneeId: "u-acme-agent", createdBy: "u-acme-admin", createdAt: "2026-07-05T13:20:00Z", updatedAt: "2026-07-05T13:20:00Z" },
  { id: "t-2003", orgId: "org-acme", title: "Dashboard charts load slowly", description: "The analytics dashboard takes over 10 seconds to render.", status: "open", priority: "medium", assigneeId: null, createdBy: "u-acme-lead", createdAt: "2026-07-07T08:00:00Z", updatedAt: "2026-07-07T08:00:00Z" },
  { id: "t-2004", orgId: "org-acme", title: "eSewa login redirect loop", description: "Users get stuck in a redirect loop when signing in with eSewa.", status: "closed", priority: "high", assigneeId: "u-acme-agent", createdBy: "u-acme-admin", createdAt: "2026-06-18T10:00:00Z", updatedAt: "2026-06-25T09:00:00Z" },

  // Annapurna Retail
  { id: "t-3001", orgId: "org-globe", title: "Checkout coupon not applying", description: "Promo code DASHAIN25 is rejected at checkout for all users.", status: "open", priority: "high", assigneeId: "u-globe-agent", createdBy: "u-globe-admin", createdAt: "2026-07-04T15:00:00Z", updatedAt: "2026-07-06T09:00:00Z" },
  { id: "t-3002", orgId: "org-globe", title: "Product images missing on mobile", description: "Product thumbnails do not load on the mobile storefront.", status: "in_progress", priority: "medium", assigneeId: "u-globe-agent", createdBy: "u-globe-admin", createdAt: "2026-07-06T10:30:00Z", updatedAt: "2026-07-08T11:00:00Z" },
  { id: "t-3003", orgId: "org-globe", title: "Loyalty points miscalculated", description: "Points earned are half of what the loyalty rules define.", status: "resolved", priority: "low", assigneeId: null, createdBy: "u-globe-admin", createdAt: "2026-06-29T09:00:00Z", updatedAt: "2026-07-01T12:00:00Z" },
];

// Initial permission model (the "default access expectations" from the spec).
// The Super Admin can edit this at runtime; it is the single source of truth.
export const defaultPermissions: PermissionMatrix = {
  SUPER_ADMIN: {
    "ticket.view": true,
    "ticket.create": true,
    "ticket.edit": true,
    "ticket.assign": true,
    "ticket.delete": true,
    "staff.manage": true,
    "org.manage": true,
    "analytics.view": true,
  },
  AUDITOR: {
    "ticket.view": true,
    "ticket.create": false,
    "ticket.edit": false,
    "ticket.assign": false,
    "ticket.delete": false,
    "staff.manage": false,
    "org.manage": false,
    "analytics.view": true,
  },
  ORG_ADMIN: {
    "ticket.view": true,
    "ticket.create": true,
    "ticket.edit": true,
    "ticket.assign": true,
    "ticket.delete": true,
    "staff.manage": true,
    "org.manage": false,
    "analytics.view": true,
  },
  TEAM_LEAD: {
    "ticket.view": true,
    "ticket.create": true,
    "ticket.edit": true,
    "ticket.assign": true,
    "ticket.delete": false,
    "staff.manage": false,
    "org.manage": false,
    "analytics.view": true,
  },
  AGENT: {
    "ticket.view": true,
    "ticket.create": false,
    "ticket.edit": true,
    "ticket.assign": false,
    "ticket.delete": false,
    "staff.manage": false,
    "org.manage": false,
    "analytics.view": false,
  },
};
