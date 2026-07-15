import type { Organization } from "@/types";
import { db, nextId } from "@/mock/db";
import { delay } from "./delay";

export async function fetchOrganizations(): Promise<Organization[]> {
  await delay();
  return structuredClone(db.organizations);
}

export async function createOrganization(
  input: Omit<Organization, "id">
): Promise<Organization> {
  await delay();
  const org: Organization = { id: nextId("org"), ...input };
  db.organizations.push(org);
  return structuredClone(org);
}

export async function updateOrganization(
  id: string,
  input: Partial<Omit<Organization, "id">>
): Promise<Organization> {
  await delay();
  const org = db.organizations.find((o) => o.id === id);
  if (!org) throw new Error("Organization not found");
  Object.assign(org, input);
  return structuredClone(org);
}
