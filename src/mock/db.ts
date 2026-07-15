import type { Organization, User, Ticket } from "@/types";
import { organizations, users, tickets } from "./seed";

// A tiny in-memory "database". The mock services read and mutate this object,
// so create/edit/delete actions persist for the whole browser session.
interface Db {
  organizations: Organization[];
  users: User[];
  tickets: Ticket[];
}

// Clone the seed so edits never mutate the original arrays.
export const db: Db = {
  organizations: structuredClone(organizations),
  users: structuredClone(users),
  tickets: structuredClone(tickets),
};

let counter = 5000;
export function nextId(prefix: string): string {
  counter += 1;
  return `${prefix}-${counter}`;
}
