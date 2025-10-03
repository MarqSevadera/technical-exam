// src/utils/api.js
// API utility for integrating with ptm-backend
// Handles rate limits, errors with retry logic, and user feedback

import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // ms

// Simple event emitter for user feedback
const listeners = [];
export function onApiFeedback(listener) {
  listeners.push(listener);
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
        emitFeedback('Rate limit reached. Retrying...');
        await delay(RETRY_DELAY * (attempt + 1));
        continue;
      }
      if (
        axiosError.code === 'ECONNABORTED' ||
        (axiosError.response && axiosError.response.status >= 500)
      ) {
        emitFeedback('Temporary error. Retrying...');
        await delay(RETRY_DELAY * (attempt + 1));
        continue;
      }
      break;
    }
  }
  emitFeedback('API request failed. Please try again.');
  throw lastError;
}

// --- ptm-backend API integration ---

// Get all tickets with optional pagination, date range, and size filters
export async function getTickets(params = {}) {
  const queryParams = { ...params };
  // Remove undefined values
  Object.keys(queryParams).forEach(
    key => queryParams[key] === undefined && delete queryParams[key]
  );
  return requestWithRetry(() => axios.get(`${API_BASE_URL}/tickets`, { params: queryParams }));
}

// Get a single ticket by ID
export async function getTicket(id) {
  return requestWithRetry(() => axios.get(`${API_BASE_URL}/tickets/${id}`));
}

// Create a new ticket
export async function createTicket(ticket) {
  return requestWithRetry(() => axios.post(`${API_BASE_URL}/tickets`, ticket));
}

// Update a ticket by ID (flat object, not wrapped)
export async function updateTicket(id, updates) {
  return requestWithRetry(() => axios.put(`${API_BASE_URL}/tickets/${id}`, { ...updates }));
}


export async function deleteTicket(id) {
  return requestWithRetry(() => axios.delete(`${API_BASE_URL}/tickets/${id}`));
}


// Default export for compatibility with import api from './api'
const api = {
  getTickets,
  getTicket,
  createTicket,
  updateTicket,
  deleteTicket,
  onApiFeedback,
};
export default api;
