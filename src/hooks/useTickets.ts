import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { TicketInput } from "@/types";
import {
  fetchTickets,
  fetchTicket,
  createTicket,
  updateTicket,
  deleteTicket,
} from "@/services/ticketService";
import { useSession } from "./useSession";
import { scopeTickets } from "@/lib/access";

// List of tickets already filtered to the user's scope + selected org.
export function useTickets() {
  const { user, activeOrgId } = useSession();
  const query = useQuery({ queryKey: ["tickets"], queryFn: fetchTickets });
  const tickets = query.data
    ? scopeTickets(user, query.data, activeOrgId)
    : [];
  return { ...query, tickets };
}

export function useTicket(id: string) {
  return useQuery({
    queryKey: ["tickets", id],
    queryFn: () => fetchTicket(id),
  });
}

// Raw, unscoped tickets. Only use for counts on records the user can already
// see (e.g. ticket totals per visible organization) — never to render a list.
export function useAllTickets() {
  return useQuery({ queryKey: ["tickets"], queryFn: fetchTickets });
}

export function useTicketMutations() {
  const qc = useQueryClient();
  const { user, activeOrgId } = useSession();
  const invalidate = () => qc.invalidateQueries({ queryKey: ["tickets"] });

  const create = useMutation({
    mutationFn: (input: TicketInput) => {
      const orgId = activeOrgId ?? user.orgId;
      if (!orgId) throw new Error("Select an organization first");
      return createTicket(orgId, user.id, input);
    },
    onSuccess: invalidate,
  });

  const update = useMutation({
    mutationFn: (args: { id: string; input: Partial<TicketInput> }) =>
      updateTicket(args.id, args.input),
    onSuccess: invalidate,
  });

  const remove = useMutation({
    mutationFn: (id: string) => deleteTicket(id),
    onSuccess: invalidate,
  });

  return { create, update, remove };
}
