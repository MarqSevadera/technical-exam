import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../utils/api';


export function useGetTasks(filters) {
  return useQuery({
    queryKey: ['tasks', filters],
    queryFn: async () => {
      return await api.getTasks(filters);
    },
  });
}


export function useGetTask(taskId) {
  return useQuery({
    queryKey: ['task', taskId],
    queryFn: async () => {
      return await api.getTask(taskId);
    },
    enabled: !!taskId,
  });
}


export function useCreateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: newTask => api.createTask(newTask),
    onSuccess: () => {
      queryClient.invalidateQueries(['tasks']);
      // Additional success feedback is handled by the API
    },
    onError: () => {
      // Error feedback is handled by the API
    },
  });
}


export function useUpdateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...updates }) => api.updateTask(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries(['tasks']);
      // Additional success feedback is handled by the API
    },
    onError: () => {
      // Error feedback is handled by the API
    },
  });
}


export function useDeleteTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: id => api.deleteTask(id),
    onSuccess: () => {
      queryClient.invalidateQueries(['tasks']);
      // Additional success feedback is handled by the API
    },
    onError: () => {
      // Error feedback is handled by the API
    },
  });
}

const useTasks = {
  useGetTasks,
  useGetTask,
  useCreateTask,
  useUpdateTask,
  useDeleteTask
};

export default useTasks;