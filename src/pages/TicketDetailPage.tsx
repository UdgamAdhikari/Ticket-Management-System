import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import { useTicket, useTicketMutations } from "@/hooks/useTickets";
import { useAllUsers } from "@/hooks/useStaff";
import { useAllOrganizations } from "@/hooks/useOrganizations";
import { usePermissions } from "@/hooks/usePermissions";
import { canAccessTicket } from "@/lib/access";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Loading } from "@/components/ui/Spinner";
import { RestrictedState } from "@/components/ui/RestrictedState";
import { Modal } from "@/components/ui/Modal";
import { inputClass } from "@/components/ui/Field";
import { StatusBadge, PriorityBadge } from "@/components/tickets/TicketBadges";
import { TicketForm } from "@/components/tickets/TicketForm";
import { formatDate } from "@/lib/format";

export function TicketDetailPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { data: ticket, isLoading } = useTicket(id);
  const { data: allUsers = [] } = useAllUsers();
  const { data: organizations = [] } = useAllOrganizations();
  const { can, user } = usePermissions();
  const { update, remove } = useTicketMutations();

  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (isLoading) return <Loading />;
  if (!ticket) return <RestrictedState message="This ticket does not exist." />;
  // Org isolation: block access even via a direct URL.
  if (!canAccessTicket(user, ticket)) return <RestrictedState />;

  const userName = (uid: string | null) =>
    allUsers.find((u) => u.id === uid)?.name ?? "Unassigned";
  const orgName =
    organizations.find((o) => o.id === ticket.orgId)?.name ?? ticket.orgId;
  const assignees = allUsers.filter((u) => u.orgId === ticket.orgId);

  const reassign = (assigneeId: string | null) =>
    update.mutate({ id: ticket.id, input: { assigneeId } });

  const doDelete = async () => {
    await remove.mutateAsync(ticket.id);
    navigate("/tickets");
  };

  return (
    <div>
      <Link
        to="/tickets"
        className="mb-4 inline-flex items-center gap-1 text-sm text-fg-muted transition-colors hover:text-brand-500"
      >
        <ArrowLeft className="h-4 w-4" /> Back to tickets
      </Link>

      <PageHeader
        title={ticket.title}
        subtitle={`${orgName} · ${ticket.id}`}
        action={
          <div className="flex gap-2">
            {can("ticket.edit") && (
              <Button variant="secondary" onClick={() => setEditing(true)}>
                <Pencil className="h-4 w-4" /> Edit
              </Button>
            )}
            {can("ticket.delete") && (
              <Button variant="danger" onClick={() => setConfirmDelete(true)}>
                <Trash2 className="h-4 w-4" /> Delete
              </Button>
            )}
          </div>
        }
      />

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-fg-muted">
            Description
          </h3>
          <p className="whitespace-pre-line leading-relaxed text-fg">
            {ticket.description}
          </p>
        </Card>

        <Card className="space-y-4">
          <Detail label="Status">
            <StatusBadge status={ticket.status} />
          </Detail>
          <Detail label="Priority">
            <PriorityBadge priority={ticket.priority} />
          </Detail>

          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-fg-muted">
              Assignee
            </p>
            {can("ticket.assign") ? (
              <select
                className={inputClass}
                value={ticket.assigneeId ?? ""}
                onChange={(e) => reassign(e.target.value || null)}
              >
                <option value="">Unassigned</option>
                {assignees.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            ) : (
              <p className="text-fg">{userName(ticket.assigneeId)}</p>
            )}
          </div>

          <Detail label="Created by">{userName(ticket.createdBy)}</Detail>
          <Detail label="Created">{formatDate(ticket.createdAt)}</Detail>
          <Detail label="Last updated">{formatDate(ticket.updatedAt)}</Detail>
        </Card>
      </div>

      {editing && (
        <TicketForm
          mode="edit"
          orgId={ticket.orgId}
          initial={ticket}
          canAssign={can("ticket.assign")}
          onClose={() => setEditing(false)}
        />
      )}

      {confirmDelete && (
        <Modal title="Delete ticket" onClose={() => setConfirmDelete(false)}>
          <p className="text-sm text-fg-muted">
            Are you sure you want to delete <strong>{ticket.title}</strong>?
            This cannot be undone.
          </p>
          <div className="mt-4 flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setConfirmDelete(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={doDelete}
              disabled={remove.isPending}
            >
              {remove.isPending ? "Deleting…" : "Delete"}
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Detail({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-fg-muted">
        {label}
      </p>
      <div className="text-fg">{children}</div>
    </div>
  );
}
