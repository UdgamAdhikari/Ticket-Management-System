import type { Ticket, TicketInput } from "@/types";
import { db, nextId } from "@/mock/db";
import { delay } from "./delay";

// These services are the mock "API". They only do raw data work.
// Permission and organization scoping live in the access layer, so the
// rules are not duplicated here.

export async function fetchTickets(): Promise<Ticket[]> {
  await delay();
  return structuredClone(db.tickets);
}

export async function fetchTicket(id: string): Promise<Ticket | null> {
  await delay(300);
  const found = db.tickets.find((t) => t.id === id);
  return found ? structuredClone(found) : null;
}

export async function createTicket(
  orgId: string,
  createdBy: string,
  input: TicketInput
): Promise<Ticket> {
  await delay();
  const now = new Date().toISOString();
  const ticket: Ticket = {
    id: nextId("t"),
    orgId,
    createdBy,
    createdAt: now,
    updatedAt: now,
    ...input,
  };
  db.tickets.unshift(ticket);
  return structuredClone(ticket);
}

export async function updateTicket(
  id: string,
  input: Partial<TicketInput>
): Promise<Ticket> {
  await delay();
  const ticket = db.tickets.find((t) => t.id === id);
  if (!ticket) throw new Error("Ticket not found");
  Object.assign(ticket, input, { updatedAt: new Date().toISOString() });
  return structuredClone(ticket);
}

export async function deleteTicket(id: string): Promise<void> {
  await delay();
  db.tickets = db.tickets.filter((t) => t.id !== id);
}
