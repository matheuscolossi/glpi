const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3333";

export function getStoredToken() {
  return localStorage.getItem("cham_token");
}

export function storeAuthSession({ token, user }) {
  localStorage.setItem("cham_token", token);
  localStorage.setItem("cham_user", JSON.stringify(user));
}

export function clearAuthSession() {
  localStorage.removeItem("cham_token");
  localStorage.removeItem("cham_user");
}

export function getStoredUser() {
  const storedUser = localStorage.getItem("cham_user");
  return storedUser ? JSON.parse(storedUser) : null;
}

export async function apiRequest(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers
  });

  const hasJsonBody = response.headers.get("content-type")?.includes("application/json");
  const data = hasJsonBody ? await response.json() : null;

  if (!response.ok) {
    throw new Error(data?.message || "Nao foi possivel concluir a requisicao.");
  }

  return data;
}

export const api = {
  login: (credentials) =>
    apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials)
    }),
  getCurrentUser: () => apiRequest("/auth/me"),
  getDashboard: () => apiRequest("/dashboard"),
  listTickets: (filters = {}) => {
    const searchParams = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        searchParams.set(key, value);
      }
    });

    const query = searchParams.toString();
    return apiRequest(`/tickets${query ? `?${query}` : ""}`);
  },
  getTicket: (ticketId) => apiRequest(`/tickets/${ticketId}`),
  createTicket: (ticket) =>
    apiRequest("/tickets", {
      method: "POST",
      body: JSON.stringify(ticket)
    }),
  updateTicket: (ticketId, ticket) =>
    apiRequest(`/tickets/${ticketId}`, {
      method: "PATCH",
      body: JSON.stringify(ticket)
    }),
  assignTicket: (ticketId, technicianId) =>
    apiRequest(`/tickets/${ticketId}/assign`, {
      method: "PATCH",
      body: JSON.stringify({ technicianId })
    }),
  listFollowUps: (ticketId) => apiRequest(`/tickets/${ticketId}/follow-ups`),
  addFollowUp: (ticketId, message) =>
    apiRequest(`/tickets/${ticketId}/follow-ups`, {
      method: "POST",
      body: JSON.stringify({ message })
    }),
  listTechnicians: () => apiRequest("/users/technicians"),
  registerUser: (user) =>
    apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify(user)
    })
};
