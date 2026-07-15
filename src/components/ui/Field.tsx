// Shared form styling so inputs look the same everywhere, in both themes.
export const inputClass =
  "w-full rounded-lg border border-line bg-surface text-fg px-3 py-1.5 text-sm outline-none transition-colors placeholder:text-fg-subtle focus:border-brand-500 focus:ring-1 focus:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-60";

interface FieldProps {
  label: string;
  children: React.ReactNode;
}

export function Field({ label, children }: FieldProps) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-fg-muted">{label}</span>
      {children}
    </label>
  );
}
