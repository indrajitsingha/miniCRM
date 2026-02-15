import {
  useQuery,
  useMutation,
  useQueryClient,
  useInfiniteQuery,
  keepPreviousData,
} from "@tanstack/react-query";
import type { Lead } from "./types";
import { api } from "./apis";

export function useLeads(params: URLSearchParams) {
  const queryParams = new URLSearchParams(params);
  queryParams.delete("page"); 

  return useInfiniteQuery({
    queryKey: ["leads", queryParams.toString()],
    queryFn: ({ pageParam = 1 }) => {
      const p = new URLSearchParams(queryParams);
      p.set("page", String(pageParam));
      return api.fetchLeads(p);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const nextPage = lastPage.page + 1;
      return nextPage <= Math.ceil(lastPage.total / lastPage.limit)
        ? nextPage
        : undefined;
    },
    placeholderData: keepPreviousData,
  });
}

export function useCreateLead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Lead>) => api.createLead(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["leads"] });
    },
  });
}

export function useLead(id: string) {
  return useQuery({
    queryKey: ["lead", id],
    queryFn: () => api.fetchLeadById(id),
  });
}

export function useUpdateLead(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Lead>) => api.updateLead(id, data),
    onSuccess: (updated) => {
      qc.setQueryData(["lead", id], updated);
      qc.invalidateQueries({ queryKey: ["leads"] });
    },
  });
}

export function useUpdateLeadStatus(id: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (status: string) => api.updateLeadStatus(id, status),
    onMutate: async (newStatus) => {
      await qc.cancelQueries({ queryKey: ["lead", id] });
      const previous = qc.getQueryData(["lead", id]);

      qc.setQueryData(["lead", id], (old: Lead | undefined) => ({
        ...(old || {} as Lead),
        status: newStatus,
      }));

      return { previous };
    },
    onError: (_err, _vars, context) => {
      qc.setQueryData(["lead", id], context?.previous);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["lead", id] });
      qc.invalidateQueries({ queryKey: ["leads"] });
    },
  });
}

export function useLeadActivities(leadId: string) {
  return useInfiniteQuery({
    queryKey: ["activities", leadId],
    queryFn: ({ pageParam = 1 }) => api.fetchLeadActivities(leadId, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const nextPage = lastPage.page + 1;
      return nextPage <= Math.ceil(lastPage.total / lastPage.limit)
        ? nextPage
        : undefined;
    },
  });
}

export function useAddNote(leadId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (content: string) => api.addNote(leadId, content),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["activities", leadId] });
      qc.invalidateQueries({ queryKey: ["lead", leadId] }); 
      qc.invalidateQueries({ queryKey: ["leads"] }); 
    },
  });
}

export function useDeleteNote(leadId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (noteId: string) => api.deleteNote(noteId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["activities", leadId] });
      qc.invalidateQueries({ queryKey: ["lead", leadId] });
    },
  });
}

export function useUpdateNote(leadId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ noteId, content }: { noteId: string; content: string }) =>
      api.updateNote(noteId, content),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["activities", leadId] });
    },
  });
}

export function useLeadStats() {
  return useQuery({
    queryKey: ["lead-stats"],
    queryFn: () => api.fetchLeadStats(),
  });
}
