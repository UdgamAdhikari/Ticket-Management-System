import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PermissionMatrix, Role, Permission } from "@/types";
import { defaultPermissions } from "@/mock/seed";

interface PermissionState {
  matrix: PermissionMatrix;
  setPermission: (role: Role, permission: Permission, value: boolean) => void;
  resetPermissions: () => void;
}

// The permission matrix is the single source of truth for "what a role can do".
// Because it lives in a store, any change re-renders every component that reads
// it (nav, buttons, routes) instantly — no reload needed.
export const usePermissionStore = create<PermissionState>()(
  persist(
    (set) => ({
      matrix: defaultPermissions,
      setPermission: (role, permission, value) =>
        set((state) => ({
          matrix: {
            ...state.matrix,
            [role]: { ...state.matrix[role], [permission]: value },
          },
        })),
      resetPermissions: () => set({ matrix: defaultPermissions }),
    }),
    { name: "fielddesk-permissions" }
  )
);
