import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import type { User, Role } from "@/types";
import { useStaff, useStaffMutations } from "@/hooks/useStaff";
import { useOrganizations } from "@/hooks/useOrganizations";
import { usePermissions } from "@/hooks/usePermissions";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Loading } from "@/components/ui/Spinner";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { Field, inputClass } from "@/components/ui/Field";
import { ROLE_LABELS } from "@/lib/constants";

// Org-level admins can only create org-level roles.
const PLATFORM_ROLES: Role[] = ["SUPER_ADMIN", "AUDITOR", "ORG_ADMIN", "TEAM_LEAD", "AGENT"];
const ORG_ROLES: Role[] = ["ORG_ADMIN", "TEAM_LEAD", "AGENT"];

export function StaffPage() {
  const { staff, isLoading } = useStaff();
  const { remove } = useStaffMutations();
  const { organizations } = useOrganizations();
  const { can } = usePermissions();

  const [editing, setEditing] = useState<User | "new" | null>(null);
  const canManage = can("staff.manage");

  const orgName = (id: string | null) =>
    organizations.find((o) => o.id === id)?.name ?? "Platform";

  return (
    <div>
      <PageHeader
        title="Staff"
        subtitle="People you are permitted to manage"
        action={
          canManage && (
            <Button onClick={() => setEditing("new")}>
              <Plus className="h-4 w-4" /> Add staff
            </Button>
          )
        }
      />

      <Card className="p-0">
        {isLoading ? (
          <Loading />
        ) : staff.length === 0 ? (
          <EmptyState title="No staff to show" />
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-wide text-fg-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">Name</th>
                <th className="px-5 py-3 font-semibold">Email</th>
                <th className="px-5 py-3 font-semibold">Role</th>
                <th className="px-5 py-3 font-semibold">Organization</th>
                {canManage && <th className="px-5 py-3" />}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {staff.map((u) => (
                <tr key={u.id} className="transition-colors hover:bg-surface-2">
                  <td className="px-5 py-3 font-medium text-fg">
                    {u.name}
                  </td>
                  <td className="px-5 py-3 text-fg-muted">{u.email}</td>
                  <td className="px-5 py-3">
                    <Badge className="bg-surface-2 text-fg-muted ring-1 ring-inset ring-line">
                      {ROLE_LABELS[u.role]}
                    </Badge>
                  </td>
                  <td className="px-5 py-3 text-fg-muted">
                    {orgName(u.orgId)}
                  </td>
                  {canManage && (
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => setEditing(u)}
                          className="rounded-lg p-1 text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => remove.mutate(u.id)}
                          className="rounded-lg p-1 text-fg-muted transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/15 dark:hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      {editing && <StaffForm initial={editing === "new" ? undefined : editing} onClose={() => setEditing(null)} />}
    </div>
  );
}

function StaffForm({ initial, onClose }: { initial?: User; onClose: () => void }) {
  const { create, update } = useStaffMutations();
  const { organizations } = useOrganizations();
  const { isPlatform, user } = usePermissions();

  const roles = isPlatform ? PLATFORM_ROLES : ORG_ROLES;
  const [name, setName] = useState(initial?.name ?? "");
  const [email, setEmail] = useState(initial?.email ?? "");
  const [role, setRole] = useState<Role>(initial?.role ?? "AGENT");
  // Org users can only create staff inside their own organization.
  const [orgId, setOrgId] = useState<string | null>(
    initial?.orgId ?? (isPlatform ? organizations[0]?.id ?? null : user.orgId)
  );

  const pending = create.isPending || update.isPending;
  // Platform roles are not tied to an organization.
  const isPlatformRole = role === "SUPER_ADMIN" || role === "AUDITOR";

  const submit = async () => {
    if (!name.trim() || !email.trim()) return;
    const payload = { name, email, role, orgId: isPlatformRole ? null : orgId };
    if (initial) {
      await update.mutateAsync({ id: initial.id, input: payload });
    } else {
      await create.mutateAsync(payload);
    }
    onClose();
  };

  return (
    <Modal title={initial ? "Edit staff" : "Add staff"} onClose={onClose}>
      <div className="space-y-4">
        <Field label="Name">
          <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field label="Email">
          <input className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Role">
            <select
              className={inputClass}
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
            >
              {roles.map((r) => (
                <option key={r} value={r}>
                  {ROLE_LABELS[r]}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Organization">
            <select
              className={inputClass}
              value={orgId ?? ""}
              disabled={isPlatformRole || !isPlatform}
              onChange={(e) => setOrgId(e.target.value || null)}
            >
              {isPlatformRole && <option value="">Platform</option>}
              {organizations.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={submit} disabled={pending || !name.trim() || !email.trim()}>
            {pending ? "Saving…" : "Save"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
