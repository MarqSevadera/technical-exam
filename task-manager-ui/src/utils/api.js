// src/utils/api.js
// API utility for integrating with task-manager backend
// Handles rate limits, errors with retry logic, and user feedback

import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // ms

// Simple event emitter for user feedback
const listeners = [];
export function onApiFeedback(listener) {
  listeners.push(listener);
  // Return unsubscribe function
  return () => {
    const index = listeners.indexOf(listener);
    if (index > -1) {
      listeners.splice(index, 1);
    }
  };
}
function emitFeedback(msg) {
  listeners.forEach(fn => fn(msg));
}

async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function requestWithRetry(requestFn, retries = MAX_RETRIES) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await requestFn();
      return response.data;
    } catch (error) {
      lastError = error;
      const axiosError = error;
      if (axiosError.response && axiosError.response.status === 429) {
        emitFeedback({ type: 'warning', message: 'Rate limit reached. Retrying...' });
        await delay(RETRY_DELAY * (attempt + 1));
        continue;
      }
      if (
        axiosError.code === 'ECONNABORTED' ||
        (axiosError.response && axiosError.response.status >= 500)
      ) {
        emitFeedback({ type: 'warning', message: 'Connection issue. Retrying...' });
        await delay(RETRY_DELAY * (attempt + 1));
        continue;
      }
      break;
    }
  }
  // Don't emit feedback here - let the specific API functions handle their own error messages
  throw lastError;
}

// --- task-manager API integration ---

// Get all tasks with optional pagination, date range, and size filters
export async function getTasks(params = {}) {
  const queryParams = { ...params };
  // Remove undefined values
  Object.keys(queryParams).forEach(
    key => queryParams[key] === undefined && delete queryParams[key]
  );
  return requestWithRetry(() => axios.get(`${API_BASE_URL}/tasks`, { params: queryParams }));
}

// Get a single task by ID
export async function getTask(id) {
  return requestWithRetry(() => axios.get(`${API_BASE_URL}/tasks/${id}`));
}

// Create a new task
export async function createTask(task) {
  try {
    const result = await requestWithRetry(() => axios.post(`${API_BASE_URL}/tasks`, task));
    emitFeedback({ type: 'success', message: 'Task created successfully!' });
    return result;
  } catch (error) {
    emitFeedback({ type: 'error', message: 'Failed to create task. Please try again.' });
    throw error;
  }
}

// Update a task by ID (flat object, not wrapped)
export async function updateTask(id, updates) {
  try {
    const result = await requestWithRetry(() => axios.put(`${API_BASE_URL}/tasks/${id}`, { ...updates }));
    emitFeedback({ type: 'success', message: 'Task updated successfully!' });
    return result;
  } catch (error) {
    emitFeedback({ type: 'error', message: 'Failed to update task. Please try again.' });
    throw error;
  }
}

export async function deleteTask(id) {
  try {
    const result = await requestWithRetry(() => axios.delete(`${API_BASE_URL}/tasks/${id}`));
    emitFeedback({ type: 'success', message: 'Task deleted successfully!' });
    return result;
  } catch (error) {
    emitFeedback({ type: 'error', message: 'Failed to delete task. Please try again.' });
    throw error;
  }
}

// Default export for compatibility with import api from './api'
const api = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  onApiFeedback,
};
export default api;
