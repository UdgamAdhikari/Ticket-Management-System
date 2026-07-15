import { create } from "zustand";
import { persist } from "zustand/middleware";
import { users } from "@/mock/seed";

interface SessionState {
  currentUserId: string;
  // Which org a platform user (Super Admin / Auditor) is currently viewing.
  // null means "All organizations". Org-level users ignore this.
  activeOrgId: string | null;
  switchUser: (userId: string) => void;
  setActiveOrg: (orgId: string | null) => void;
}

// Start signed in as the Super Admin so every feature is reachable.
const firstUser = users[0].id;

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      currentUserId: firstUser,
      activeOrgId: null,
      switchUser: (userId) => set({ currentUserId: userId, activeOrgId: null }),
      setActiveOrg: (orgId) => set({ activeOrgId: orgId }),
    }),
    { name: "fielddesk-session" }
  )
);
