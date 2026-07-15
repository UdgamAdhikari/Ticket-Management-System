import { useState } from "react";
import { Plus, Pencil } from "lucide-react";
import type { Organization } from "@/types";
import { useOrganizations, useOrganizationMutations } from "@/hooks/useOrganizations";
import { useAllTickets } from "@/hooks/useTickets";
import { useAllUsers } from "@/hooks/useStaff";
import { usePermissions } from "@/hooks/usePermissions";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Loading } from "@/components/ui/Spinner";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { Field, inputClass } from "@/components/ui/Field";

export function OrganizationsPage() {
  const { organizations, isLoading } = useOrganizations();
  const { data: tickets = [] } = useAllTickets();
  const { data: users = [] } = useAllUsers();
  const { can } = usePermissions();

  const [editing, setEditing] = useState<Organization | "new" | null>(null);
  const canManage = can("org.manage");

  return (
    <div>
      <PageHeader
        title="Organizations"
        subtitle="Organizations you are permitted to access"
        action={
          canManage && (
            <Button onClick={() => setEditing("new")}>
              <Plus className="h-4 w-4" /> New organization
            </Button>
          )
        }
      />

      {isLoading ? (
        <Loading />
      ) : organizations.length === 0 ? (
        <EmptyState title="No organizations to show" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {organizations.map((org) => (
            <Card key={org.id} className="transition-colors hover:border-brand-500/40">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-fg">{org.name}</h3>
                  <p className="text-sm text-fg-muted">{org.industry}</p>
                </div>
                {canManage && (
                  <button
                    onClick={() => setEditing(org)}
                    className="rounded-lg p-1 text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="mt-4 flex gap-6 text-sm">
                <span className="text-fg-muted">
                  <strong className="text-fg">
                    {tickets.filter((t) => t.orgId === org.id).length}
                  </strong>{" "}
                  tickets
                </span>
                <span className="text-fg-muted">
                  <strong className="text-fg">
                    {users.filter((u) => u.orgId === org.id).length}
                  </strong>{" "}
                  staff
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {editing && (
        <OrganizationForm
          initial={editing === "new" ? undefined : editing}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}

function OrganizationForm({
  initial,
  onClose,
}: {
  initial?: Organization;
  onClose: () => void;
}) {
  const { create, update } = useOrganizationMutations();
  const [name, setName] = useState(initial?.name ?? "");
  const [industry, setIndustry] = useState(initial?.industry ?? "");
  const pending = create.isPending || update.isPending;

  const submit = async () => {
    if (!name.trim()) return;
    if (initial) {
      await update.mutateAsync({ id: initial.id, input: { name, industry } });
    } else {
      await create.mutateAsync({ name, industry });
    }
    onClose();
  };

  return (
    <Modal
      title={initial ? "Edit organization" : "New organization"}
      onClose={onClose}
    >
      <div className="space-y-4">
        <Field label="Name">
          <input
            className={inputClass}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Field>
        <Field label="Industry">
          <input
            className={inputClass}
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
          />
        </Field>
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={submit} disabled={pending || !name.trim()}>
            {pending ? "Saving…" : "Save"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
