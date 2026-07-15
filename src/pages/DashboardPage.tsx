import { Link } from "react-router-dom";
import { useTickets } from "@/hooks/useTickets";
import { usePermissions } from "@/hooks/usePermissions";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Loading } from "@/components/ui/Spinner";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatusBadge, PriorityBadge } from "@/components/tickets/TicketBadges";
import { ROLE_LABELS } from "@/lib/constants";

const SCOPE_TEXT: Record<string, string> = {
  PLATFORM: "You can see tickets across every organization.",
  ORGANIZATION: "You can see tickets within your organization.",
  ASSIGNED: "You can see the tickets assigned to you.",
};

export function DashboardPage() {
  const { tickets, isLoading } = useTickets();
  const { user, scope } = usePermissions();

  const stat = (predicate: (t: (typeof tickets)[number]) => boolean) =>
    tickets.filter(predicate).length;

  const stats = [
    { label: "Total", value: tickets.length },
    { label: "Open", value: stat((t) => t.status === "open") },
    { label: "In progress", value: stat((t) => t.status === "in_progress") },
    { label: "Urgent", value: stat((t) => t.priority === "urgent") },
  ];

  return (
    <div>
      <PageHeader
        title={`Welcome, ${user.name.split(" ")[0]}`}
        subtitle={`${ROLE_LABELS[user.role]} · ${SCOPE_TEXT[scope]}`}
      />

      {isLoading ? (
        <Loading />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((s) => (
              <Card key={s.label} className="transition-colors hover:border-brand-500/40">
                <p className="text-sm text-fg-muted">{s.label}</p>
                <p className="mt-1 text-3xl font-semibold tracking-tight text-fg">
                  {s.value}
                </p>
              </Card>
            ))}
          </div>

          <h2 className="mb-3 mt-8 font-semibold text-fg">
            Recent tickets
          </h2>
          <Card className="p-0">
            {tickets.length === 0 ? (
              <EmptyState title="No tickets to show" />
            ) : (
              <ul className="divide-y divide-line">
                {tickets.slice(0, 5).map((t) => (
                  <li key={t.id}>
                    <Link
                      to={`/tickets/${t.id}`}
                      className="flex items-center justify-between px-5 py-3 transition-colors hover:bg-surface-2"
                    >
                      <span className="font-medium text-fg">
                        {t.title}
                      </span>
                      <span className="flex gap-2">
                        <PriorityBadge priority={t.priority} />
                        <StatusBadge status={t.status} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
