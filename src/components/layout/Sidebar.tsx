import { NavLink } from "react-router-dom";
import clsx from "clsx";
import { Headset } from "lucide-react";
import { NAV_ITEMS } from "@/lib/nav";
import { usePermissions } from "@/hooks/usePermissions";

export function Sidebar() {
  const { can, role } = usePermissions();

  // Filter the menu with the live permission matrix.
  const items = NAV_ITEMS.filter((item) => {
    if (item.superAdminOnly && role !== "SUPER_ADMIN") return false;
    if (item.permission && !can(item.permission)) return false;
    return true;
  });

  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-line bg-surface">
      <div className="flex items-center gap-2.5 px-5 py-4">
        <div className="rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 p-1.5 text-white shadow-glow">
          <Headset className="h-5 w-5" />
        </div>
        <span className="text-lg font-semibold tracking-tight text-fg">
          FieldDesk
        </span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              clsx(
                "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-brand-500/10 text-brand-600 dark:text-brand-300"
                  : "text-fg-muted hover:bg-surface-2 hover:text-fg"
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={clsx(
                    "h-4 w-4 transition-colors",
                    isActive
                      ? "text-brand-500 dark:text-brand-400"
                      : "text-fg-subtle group-hover:text-fg-muted"
                  )}
                />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <p className="px-5 py-4 text-xs text-fg-subtle">Mock data · no backend</p>
    </aside>
  );
}
