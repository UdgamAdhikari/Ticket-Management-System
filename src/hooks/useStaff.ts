import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
  type StaffInput,
} from "@/services/staffService";
import { useSession } from "./useSession";
import { scopeUsers } from "@/lib/access";

// Staff filtered to the user's scope + selected org.
export function useStaff() {
  const { user, activeOrgId } = useSession();
  const query = useQuery({ queryKey: ["users"], queryFn: fetchUsers });
  const staff = query.data ? scopeUsers(user, query.data, activeOrgId) : [];
  return { ...query, staff };
}

// Unfiltered users — used to look up assignee names on tickets.
export function useAllUsers() {
  return useQuery({ queryKey: ["users"], queryFn: fetchUsers });
}

export function useStaffMutations() {
  const qc = useQueryClient();
  const invalidate = () => qc.invalidateQueries({ queryKey: ["users"] });

  const create = useMutation({
    mutationFn: (input: StaffInput) => createUser(input),
    onSuccess: invalidate,
  });

  const update = useMutation({
    mutationFn: (args: { id: string; input: Partial<StaffInput> }) =>
      updateUser(args.id, args.input),
    onSuccess: invalidate,
  });

  const remove = useMutation({
    mutationFn: (id: string) => deleteUser(id),
    onSuccess: invalidate,
  });

  return { create, update, remove };
}
