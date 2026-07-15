import type { Permission } from "@/types";
import { usePermissions } from "@/hooks/usePermissions";

interface Props {
  permission: Permission;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

// Wrap any control (button, field) so it only renders when allowed.
// This keeps permission checks out of the page markup itself.
export function PermissionGate({ permission, children, fallback = null }: Props) {
  const { can } = usePermissions();
  return <>{can(permission) ? children : fallback}</>;
}
