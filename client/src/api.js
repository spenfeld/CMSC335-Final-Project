// Centralized fetch helpers so components don't repeat fetch boilerplate.
// In development, Vite proxies /api requests to the Express server (see vite.config.js
// or use the full URL below if you skip the proxy).

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5001";

async function handleResponse(res) {
  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    throw new Error(errorBody.error || `Request failed with status ${res.status}`);
  }
  return res.json();
}

// GET the entire database (optionally filtered by organization/category)
export async function getEvents(filters = {}) {
  const params = new URLSearchParams(filters).toString();
  const url = params ? `${API_BASE}/api/events?${params}` : `${API_BASE}/api/events`;
  const res = await fetch(url);
  return handleResponse(res);
}

// POST a new event
export async function createEvent(eventData) {
  const res = await fetch(`${API_BASE}/api/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(eventData),
  });
  return handleResponse(res);
}

// PUT (update) an existing event
export async function updateEvent(id, eventData) {
  const res = await fetch(`${API_BASE}/api/events/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(eventData),
  });
  return handleResponse(res);
}

// DELETE an event
export async function deleteEvent(id) {
  const res = await fetch(`${API_BASE}/api/events/${id}`, {
    method: "DELETE",
  });
  return handleResponse(res);
}
