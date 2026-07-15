import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTickets } from "@/hooks/useTickets";
import { useAllOrganizations } from "@/hooks/useOrganizations";
import { usePermissions } from "@/hooks/usePermissions";
import { useThemeStore } from "@/store/themeStore";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Loading } from "@/components/ui/Spinner";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  STATUSES,
  STATUS_LABELS,
  PRIORITIES,
  PRIORITY_LABELS,
} from "@/lib/constants";

// Priority slice colors: slate / sky / orange / red, brightened a touch so
// they stay legible on the dark navy surface too.
const PIE_COLORS = ["#94a3b8", "#38bdf8", "#fb923c", "#f87171"];

export function AnalyticsPage() {
  // Same scoped hook as the rest of the app, so analytics never leaks data.
  const { tickets, isLoading } = useTickets();
  const { data: organizations = [] } = useAllOrganizations();
  const { isPlatform } = usePermissions();
  const isDark = useThemeStore((s) => s.theme === "dark");

  // Chart chrome colors follow the active theme.
  const axisColor = isDark ? "#9aa7c2" : "#5c6a85";
  const gridColor = isDark ? "rgba(148,163,184,0.14)" : "rgba(100,116,139,0.16)";
  const tooltipStyle = {
    background: isDark ? "#0f172c" : "#ffffff",
    border: `1px solid ${isDark ? "#273356" : "#e0e6f0"}`,
    borderRadius: 10,
    color: isDark ? "#e3e9f5" : "#18243d",
    fontSize: 13,
    boxShadow: "0 8px 30px -12px rgba(15,23,42,0.35)",
  };
  const barFill = isDark ? "#6090fa" : "#3b6ef6";
  const orgBarFill = isDark ? "#34d399" : "#22c55e";

  if (isLoading) return <Loading />;

  const byStatus = STATUSES.map((s) => ({
    name: STATUS_LABELS[s],
    value: tickets.filter((t) => t.status === s).length,
  }));

  const byPriority = PRIORITIES.map((p) => ({
    name: PRIORITY_LABELS[p],
    value: tickets.filter((t) => t.priority === p).length,
  }));

  const byOrg = organizations
    .map((o) => ({
      name: o.name,
      value: tickets.filter((t) => t.orgId === o.id).length,
    }))
    .filter((row) => row.value > 0);

  return (
    <div>
      <PageHeader
        title="Analytics"
        subtitle="Ticket insights within your access scope"
      />

      {tickets.length === 0 ? (
        <EmptyState title="No data to analyze yet" />
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <h3 className="mb-4 font-semibold text-fg">Tickets by status</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={byStatus}>
                <CartesianGrid vertical={false} stroke={gridColor} />
                <XAxis
                  dataKey="name"
                  fontSize={12}
                  stroke={axisColor}
                  tickLine={false}
                  axisLine={{ stroke: gridColor }}
                />
                <YAxis
                  allowDecimals={false}
                  fontSize={12}
                  stroke={axisColor}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: gridColor }}
                  contentStyle={tooltipStyle}
                />
                <Bar dataKey="value" fill={barFill} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card>
            <h3 className="mb-4 font-semibold text-fg">Tickets by priority</h3>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={byPriority}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                  stroke={isDark ? "#0f172c" : "#ffffff"}
                  strokeWidth={2}
                >
                  {byPriority.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Only platform users compare across organizations. */}
          {isPlatform && byOrg.length > 0 && (
            <Card className="md:col-span-2">
              <h3 className="mb-4 font-semibold text-fg">
                Tickets by organization
              </h3>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={byOrg}>
                  <CartesianGrid vertical={false} stroke={gridColor} />
                  <XAxis
                    dataKey="name"
                    fontSize={12}
                    stroke={axisColor}
                    tickLine={false}
                    axisLine={{ stroke: gridColor }}
                  />
                  <YAxis
                    allowDecimals={false}
                    fontSize={12}
                    stroke={axisColor}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: gridColor }}
                    contentStyle={tooltipStyle}
                  />
                  <Bar dataKey="value" fill={orgBarFill} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
