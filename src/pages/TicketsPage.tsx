import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { useTickets } from "@/hooks/useTickets";
import { useAllUsers } from "@/hooks/useStaff";
import { useAllOrganizations } from "@/hooks/useOrganizations";
import { usePermissions } from "@/hooks/usePermissions";
import { effectiveOrgId } from "@/lib/access";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Loading } from "@/components/ui/Spinner";
import { EmptyState } from "@/components/ui/EmptyState";
import { inputClass } from "@/components/ui/Field";
import { StatusBadge, PriorityBadge } from "@/components/tickets/TicketBadges";
import { TicketForm } from "@/components/tickets/TicketForm";
import { STATUSES, STATUS_LABELS } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import type { TicketStatus } from "@/types";

export function TicketsPage() {
  const navigate = useNavigate();
  const { tickets, isLoading } = useTickets();
  const { data: allUsers = [] } = useAllUsers();
  const { data: organizations = [] } = useAllOrganizations();
  const { can, isPlatform, user, activeOrgId } = usePermissions();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<TicketStatus | "all">("all");
  const [creating, setCreating] = useState(false);

  const userName = (id: string | null) =>
    allUsers.find((u) => u.id === id)?.name ?? "Unassigned";
  const orgName = (id: string) =>
    organizations.find((o) => o.id === id)?.name ?? id;

  const filtered = useMemo(
    () =>
      tickets.filter((t) => {
        const matchesSearch = t.title
          .toLowerCase()
          .includes(search.toLowerCase());
        const matchesStatus = status === "all" || t.status === status;
        return matchesSearch && matchesStatus;
      }),
    [tickets, search, status]
  );

  // Platform users must pick an org before they can create a ticket.
  const createOrgId = effectiveOrgId(user, activeOrgId);
  const canCreate = can("ticket.create");

  return (
    <div>
      <PageHeader
        title="Tickets"
        subtitle="Support tickets within your access scope"
        action={
          canCreate && (
            <Button
              onClick={() => setCreating(true)}
              disabled={!createOrgId}
              title={
                createOrgId
                  ? undefined
                  : "Select an organization in the top bar first"
              }
            >
              <Plus className="h-4 w-4" /> New ticket
            </Button>
          )
        }
      />

      <div className="mb-4 flex gap-3">
        <input
          className={inputClass + " max-w-xs"}
          placeholder="Search by title…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className={inputClass + " max-w-[10rem]"}
          value={status}
          onChange={(e) => setStatus(e.target.value as TicketStatus | "all")}
        >
          <option value="all">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </div>

      <Card className="p-0">
        {isLoading ? (
          <Loading />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No tickets found"
            hint="Try clearing the filters, or create a new ticket."
          />
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-wide text-fg-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">Title</th>
                {isPlatform && <th className="px-5 py-3 font-semibold">Organization</th>}
                <th className="px-5 py-3 font-semibold">Priority</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Assignee</th>
                <th className="px-5 py-3 font-semibold">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((t) => (
                <tr
                  key={t.id}
                  onClick={() => navigate(`/tickets/${t.id}`)}
                  className="cursor-pointer transition-colors hover:bg-surface-2"
                >
                  <td className="px-5 py-3 font-medium text-fg">
                    {t.title}
                  </td>
                  {isPlatform && (
                    <td className="px-5 py-3 text-fg-muted">
                      {orgName(t.orgId)}
                    </td>
                  )}
                  <td className="px-5 py-3">
                    <PriorityBadge priority={t.priority} />
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge status={t.status} />
                  </td>
                  <td className="px-5 py-3 text-fg-muted">
                    {userName(t.assigneeId)}
                  </td>
                  <td className="px-5 py-3 text-fg-muted">
                    {formatDate(t.updatedAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      {creating && createOrgId && (
        <TicketForm
          mode="create"
          orgId={createOrgId}
          canAssign={can("ticket.assign")}
          onClose={() => setCreating(false)}
        />
      )}
    </div>
  );
}
