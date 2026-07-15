import type { Permission } from "@/types";
import { usePermissionStore } from "@/store/permissionStore";
import { useSession } from "./useSession";
import { scopeOf, isPlatformUser } from "@/lib/access";

// The one hook every component uses to ask "is this action allowed?".
// It reads the live permission matrix, so a Super Admin's change is reflected
// everywhere on the next render.
export function usePermissions() {
  const { user, activeOrgId } = useSession();
  const matrix = usePermissionStore((s) => s.matrix);

  const can = (permission: Permission): boolean =>
    matrix[user.role]?.[permission] ?? false;

  return {
    user,
    activeOrgId,
    role: user.role,
    scope: scopeOf(user),
    isPlatform: isPlatformUser(user),
    can,
  };
}
