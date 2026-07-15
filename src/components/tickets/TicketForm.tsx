import { useState } from "react";
import type { Ticket, TicketInput } from "@/types";
import { useTicketMutations } from "@/hooks/useTickets";
import { useAllUsers } from "@/hooks/useStaff";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Field, inputClass } from "@/components/ui/Field";
import { STATUSES, PRIORITIES, STATUS_LABELS, PRIORITY_LABELS } from "@/lib/constants";

interface Props {
  mode: "create" | "edit";
  orgId: string;
  initial?: Ticket;
  // Assigning is a separate permission from editing, so the field is disabled
  // when the user may edit but not assign.
  canAssign: boolean;
  onClose: () => void;
}

export function TicketForm({ mode, orgId, initial, canAssign, onClose }: Props) {
  const { create, update } = useTicketMutations();
  const { data: allUsers = [] } = useAllUsers();
  const assignees = allUsers.filter((u) => u.orgId === orgId);

  const [form, setForm] = useState<TicketInput>({
    title: initial?.title ?? "",
    description: initial?.description ?? "",
    status: initial?.status ?? "open",
    priority: initial?.priority ?? "medium",
    assigneeId: initial?.assigneeId ?? null,
  });

  const set = <K extends keyof TicketInput>(key: K, value: TicketInput[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const pending = create.isPending || update.isPending;

  const submit = async () => {
    if (!form.title.trim()) return;
    if (mode === "create") {
      await create.mutateAsync(form);
    } else if (initial) {
      await update.mutateAsync({ id: initial.id, input: form });
    }
    onClose();
  };

  return (
    <Modal
      title={mode === "create" ? "New ticket" : "Edit ticket"}
      onClose={onClose}
    >
      <div className="space-y-4">
        <Field label="Title">
          <input
            className={inputClass}
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="Short summary"
          />
        </Field>

        <Field label="Description">
          <textarea
            className={inputClass}
            rows={3}
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
          />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Status">
            <select
              className={inputClass}
              value={form.status}
              onChange={(e) => set("status", e.target.value as TicketInput["status"])}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABELS[s]}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Priority">
            <select
              className={inputClass}
              value={form.priority}
              onChange={(e) => set("priority", e.target.value as TicketInput["priority"])}
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {PRIORITY_LABELS[p]}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label={canAssign ? "Assignee" : "Assignee (requires assign permission)"}>
          <select
            className={inputClass}
            disabled={!canAssign}
            value={form.assigneeId ?? ""}
            onChange={(e) => set("assigneeId", e.target.value || null)}
          >
            <option value="">Unassigned</option>
            {assignees.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        </Field>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={submit} disabled={pending || !form.title.trim()}>
            {pending ? "Saving…" : "Save"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
