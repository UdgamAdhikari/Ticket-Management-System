import { useSessionStore } from "@/store/sessionStore";
import { users } from "@/mock/seed";

// Resolves the raw session ids into the actual user object plus the
// currently selected org. Everything else in the app reads the user from here.
export function useSession() {
  const currentUserId = useSessionStore((s) => s.currentUserId);
  const activeOrgId = useSessionStore((s) => s.activeOrgId);
  const user = users.find((u) => u.id === currentUserId) ?? users[0];
  return { user, activeOrgId };
}
