import type { Permission } from "@/types";
import { usePermissions } from "@/hooks/usePermissions";
import { RestrictedState } from "@/components/ui/RestrictedState";

interface Props {
  permission?: Permission;
  superAdminOnly?: boolean;
  children: React.ReactNode;
}

// Guards a whole route. If the permission is revoked while the user is on the
// page, the guard re-renders and swaps in the restricted view immediately.
export function RouteGuard({ permission, superAdminOnly, children }: Props) {
  const { can, role } = usePermissions();

  if (superAdminOnly && role !== "SUPER_ADMIN") {
    return <RestrictedState message="Only a Super Admin can open this page." />;
  }
  if (permission && !can(permission)) {
    return <RestrictedState />;
  }
  return <>{children}</>;
}
