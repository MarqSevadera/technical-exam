import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../utils/api';


export function useGetTickets(filters) {
  return useQuery({
    queryKey: ['tickets', filters],
    queryFn: async () => {
      return await api.getTickets(filters);
    },
  });
}


export function useGetTicket(ticketId) {
  return useQuery({
    queryKey: ['ticket', ticketId],
    queryFn: async () => {
      return await api.getTicket(ticketId);
    },
    enabled: !!ticketId,
  });
}


export function useCreateTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: newTicket => api.createTicket(newTicket),
    onSuccess: () => queryClient.invalidateQueries(['tickets']),
  });
}


export function useUpdateTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...updates }) => api.updateTicket(id, updates),
    onSuccess: () => queryClient.invalidateQueries(['tickets']),
  });
}


export function useDeleteTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: id => api.deleteTicket(id),
    onSuccess: () => queryClient.invalidateQueries(['tickets']),
  });
}

const useTickets = {
  useGetTickets,
  useGetTicket,
  useCreateTicket,
  useUpdateTicket,
  useDeleteTicket
};

export default useTickets;
