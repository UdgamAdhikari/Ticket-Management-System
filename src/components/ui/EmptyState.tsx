import { Inbox } from "lucide-react";

interface Props {
  title: string;
  hint?: string;
}

export function EmptyState({ title, hint }: Props) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
      <div className="rounded-full bg-surface-2 p-3">
        <Inbox className="h-7 w-7 text-fg-subtle" />
      </div>
      <p className="font-medium text-fg">{title}</p>
      {hint && <p className="max-w-sm text-sm text-fg-muted">{hint}</p>}
    </div>
  );
}
