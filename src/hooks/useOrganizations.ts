import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Organization } from "@/types";
import {
  fetchOrganizations,
  createOrganization,
  updateOrganization,
} from "@/services/orgService";
import { useSession } from "./useSession";
import { visibleOrgIds } from "@/lib/access";

// Organizations filtered to the ones the user is allowed to see.
export function useOrganizations() {
  const { user } = useSession();
  const query = useQuery({
    queryKey: ["organizations"],
    queryFn: fetchOrganizations,
  });
  const allowed = query.data ? visibleOrgIds(user, query.data) : [];
  const organizations = query.data
    ? query.data.filter((o) => allowed.includes(o.id))
    : [];
  return { ...query, organizations };
}

// Unfiltered list — used for lookups such as showing an org name by id.
export function useAllOrganizations() {
  return useQuery({
    queryKey: ["organizations"],
    queryFn: fetchOrganizations,
  });
}

export function useOrganizationMutations() {
  const qc = useQueryClient();
  const invalidate = () =>
    qc.invalidateQueries({ queryKey: ["organizations"] });

  const create = useMutation({
    mutationFn: (input: Omit<Organization, "id">) => createOrganization(input),
    onSuccess: invalidate,
  });

  const update = useMutation({
    mutationFn: (args: { id: string; input: Partial<Omit<Organization, "id">> }) =>
      updateOrganization(args.id, args.input),
    onSuccess: invalidate,
  });

  return { create, update };
}
