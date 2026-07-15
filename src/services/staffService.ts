import type { User, Role } from "@/types";
import { db, nextId } from "@/mock/db";
import { delay } from "./delay";

export interface StaffInput {
  name: string;
  email: string;
  role: Role;
  orgId: string | null;
}

export async function fetchUsers(): Promise<User[]> {
  await delay();
  return structuredClone(db.users);
}

export async function createUser(input: StaffInput): Promise<User> {
  await delay();
  const user: User = { id: nextId("u"), ...input };
  db.users.push(user);
  return structuredClone(user);
}

export async function updateUser(
  id: string,
  input: Partial<StaffInput>
): Promise<User> {
  await delay();
  const user = db.users.find((u) => u.id === id);
  if (!user) throw new Error("User not found");
  Object.assign(user, input);
  return structuredClone(user);
}

export async function deleteUser(id: string): Promise<void> {
  await delay();
  db.users = db.users.filter((u) => u.id !== id);
}
