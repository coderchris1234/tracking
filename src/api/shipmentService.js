import api from "./axiosInstance";

// TODO: replace mock data with these calls when the backend is ready

export async function getShipments() {
  const response = await api.get("/shipments");
  return response.data;
}

export async function createShipment(data) {
  const response = await api.post("/shipments", data);
  return response.data;
}

export async function updateShipment(id, data) {
  const response = await api.put(`/shipments/${id}`, data);
  return response.data;
}

export async function deleteShipment(id) {
  const response = await api.delete(`/shipments/${id}`);
  return response.data;
}

export async function trackShipment(trackingId) {
  const response = await api.get(`/track/${trackingId}`);
  return response.data;
}

export async function loginAdmin(email, password) {
  const response = await api.post("/auth/login", { email, password });
  return response.data; // expects { token, user }
}
