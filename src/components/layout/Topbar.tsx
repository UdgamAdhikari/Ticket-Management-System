import { useSessionStore } from "@/store/sessionStore";
import { usePermissions } from "@/hooks/usePermissions";
import { useAllOrganizations } from "@/hooks/useOrganizations";
import { users } from "@/mock/seed";
import { ROLE_LABELS } from "@/lib/constants";
import { inputClass } from "@/components/ui/Field";
import { Badge } from "@/components/ui/Badge";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

// The top bar drives the session simulation:
//  - switch between any seeded user (to test each role)
//  - platform users can also pick which organization they are viewing
export function Topbar() {
  const switchUser = useSessionStore((s) => s.switchUser);
  const setActiveOrg = useSessionStore((s) => s.setActiveOrg);
  const { user, activeOrgId, isPlatform } = usePermissions();
  const { data: organizations = [] } = useAllOrganizations();

  const orgName = (id: string | null) =>
    organizations.find((o) => o.id === id)?.name ?? "—";

  return (
    <header className="flex items-center justify-between border-b border-line bg-surface px-6 py-3">
      <div>
        <p className="text-sm text-fg-muted">Signed in as</p>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-fg">{user.name}</span>
          <Badge className="bg-brand-500/10 text-brand-600 ring-1 ring-inset ring-brand-500/20 dark:text-brand-300">
            {ROLE_LABELS[user.role]}
          </Badge>
          {!isPlatform && (
            <span className="text-sm text-fg-muted">{orgName(user.orgId)}</span>
          )}
        </div>
      </div>

      <div className="flex items-end gap-4">
        {/* Platform users choose the organization scope. */}
        {isPlatform && (
          <label className="space-y-1">
            <span className="block text-sm font-medium text-fg-muted">
              Viewing organization
            </span>
            <select
              className={inputClass}
              value={activeOrgId ?? ""}
              onChange={(e) => setActiveOrg(e.target.value || null)}
            >
              <option value="">All organizations</option>
              {organizations.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name}
                </option>
              ))}
            </select>
          </label>
        )}

        <label className="space-y-1">
          <span className="block text-sm font-medium text-fg-muted">
            Switch user
          </span>
          <select
            className={inputClass}
            value={user.id}
            onChange={(e) => switchUser(e.target.value)}
          >
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} · {ROLE_LABELS[u.role]}
              </option>
            ))}
          </select>
        </label>

        {/* Light / dark switch. */}
        <div className="flex h-full items-end pb-0.5">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
