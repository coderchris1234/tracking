import api from "./axiosInstance";

// POST /login
export async function loginAdmin(companyEmail, password) {
  const response = await api.post("/login", { companyEmail, password });
  return response.data; // { token, ... }
}

// GET /allOrders
export async function getAllOrders() {
  const response = await api.get("/allOrders");
  return response.data; // { message, data: [...] }
}

// POST /order
export async function createOrder(data) {
  // data: { customerName, weight, origin, destination, carrier }
  const response = await api.post("/order", data);
  return response.data;
}

// GET /order/track/:trackingId
export async function trackOrder(trackingId) {
  const response = await api.get(`/order/track/${trackingId}`);
  return response.data;
}

// PATCH /alter/:id
export async function updateOrder(id, data) {
  const response = await api.patch(`/alter/${id}`, data);
  return response.data;
}

// DELETE /remove/:id
export async function deleteOrder(id) {
  const response = await api.delete(`/remove/${id}`);
  return response.data;
}

// GET /dashboard
export async function getDashboardMetrics() {
  const response = await api.get("/dashboard");
  return response.data;
}
