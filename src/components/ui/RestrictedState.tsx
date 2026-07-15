import { Lock } from "lucide-react";

// Shown when a user reaches something their permissions do not allow.
export function RestrictedState({
  message = "You do not have permission to view this page.",
}: {
  message?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-20 text-center">
      <div className="rounded-full bg-brand-500/10 p-3 text-brand-500 ring-1 ring-brand-500/20">
        <Lock className="h-6 w-6" />
      </div>
      <p className="font-medium text-fg">Access restricted</p>
      <p className="max-w-sm text-sm text-fg-muted">{message}</p>
    </div>
  );
}
