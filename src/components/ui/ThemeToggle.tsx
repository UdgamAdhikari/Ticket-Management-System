import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "@/store/themeStore";

// Sun / Moon switch for the top bar. The choice persists to localStorage.
export function ThemeToggle() {
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface-2 text-fg-muted transition-colors hover:border-brand-500/50 hover:text-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
    >
      {isDark ? <Sun className="h-[1.05rem] w-[1.05rem]" /> : <Moon className="h-[1.05rem] w-[1.05rem]" />}
    </button>
  );
}
