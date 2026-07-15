import { RotateCcw } from "lucide-react";
import { usePermissionStore } from "@/store/permissionStore";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ROLES, ROLE_LABELS, PERMISSIONS } from "@/lib/constants";

// The Super Admin edits the live permission matrix here. Because every part of
// the app reads from this same store, toggling a box updates navigation,
// routes, buttons and fields immediately — no reload.
export function PermissionsPage() {
  const matrix = usePermissionStore((s) => s.matrix);
  const setPermission = usePermissionStore((s) => s.setPermission);
  const reset = usePermissionStore((s) => s.resetPermissions);

  return (
    <div>
      <PageHeader
        title="Permissions"
        subtitle="Changes apply instantly across the whole app"
        action={
          <Button variant="secondary" onClick={reset}>
            <RotateCcw className="h-4 w-4" /> Reset to defaults
          </Button>
        }
      />

      <Card className="overflow-x-auto p-0">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-wide text-fg-muted">
            <tr>
              <th className="px-5 py-3 font-semibold">Permission</th>
              {ROLES.map((role) => (
                <th key={role} className="px-4 py-3 text-center font-semibold">
                  {ROLE_LABELS[role]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {PERMISSIONS.map(({ key, label }) => (
              <tr key={key} className="transition-colors hover:bg-surface-2">
                <td className="px-5 py-3 font-medium text-fg">{label}</td>
                {ROLES.map((role) => (
                  <td key={role} className="px-4 py-3 text-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 cursor-pointer accent-brand-500"
                      checked={matrix[role][key]}
                      onChange={(e) =>
                        setPermission(role, key, e.target.checked)
                      }
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <p className="mt-4 text-sm text-fg-muted">
        Tip: switch to a role in the top bar after editing to see the effect
        right away.
      </p>
    </div>
  );
}
