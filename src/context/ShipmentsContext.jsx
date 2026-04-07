import { createContext, useContext, useState, useEffect } from "react";
import { getAllOrders, createOrder, updateOrder, deleteOrder } from "../api/shipmentService.js";

// Timeline steps — labels match what users see, status values match what the API uses
const STEPS = [
  { label: "Order Placed",     status: "processing" },
  { label: "Shipped",          status: "shipped" },
  { label: "In Transit",       status: "in transit" },
  { label: "Out for Delivery", status: "out for delivery" },
  { label: "Delivered",        status: "delivered" },
];

function buildTimeline(status, origin, dest) {
  // Special statuses get a single descriptive step instead of the normal progress bar
  if (status === "cancelled") {
    return [{ step: "Order Cancelled", location: "—", completed: false, active: true, special: "cancelled" }];
  }
  if (status === "on hold") {
    return [{ step: "Order On Hold", location: "—", completed: false, active: true, special: "hold" }];
  }

  const activeIndex = STEPS.findIndex((s) => s.status === status?.toLowerCase());
  const resolved = activeIndex === -1 ? 0 : activeIndex;
  return STEPS.map((s, i) => ({
    step: s.label,
    location: i === 0 ? origin : i === STEPS.length - 1 ? dest : "—",
    completed: i < resolved,
    active: i === resolved,
  }));
}

function mapOrder(order) {
  const status = order.status?.toLowerCase() || "processing";
  return {
    _id: order._id || order.id,
    id: order.trackingId,
    customer: order.customerName,
    origin: order.origin,
    dest: order.destination,
    status,
    weight: order.weight ? `${order.weight} kg` : "—",
    carrier: order.carrier,
    currentLocation: order.origin,
    estimatedDelivery: order.estimatedDate || "—",
    date: order.createdAt
      ? new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
      : "—",
    timeline: buildTimeline(status, order.origin, order.destination),
  };
}

const ShipmentsContext = createContext(null);

export function ShipmentsProvider({ children }) {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllOrders()
      .then((res) => {
        const orders = res.data || res;
        if (Array.isArray(orders) && orders.length > 0) {
          setShipments(orders.map(mapOrder));
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function addShipment(formData) {
    try {
      const res = await createOrder({
        customerName: formData.customer,
        weight: parseFloat(formData.weight) || 0,
        origin: formData.origin,
        destination: formData.dest,
        carrier: formData.carrier,
        estimatedDate: formData.estimatedDate || "",
      });
      const order = res.data || res;
      setShipments((prev) => [mapOrder(order), ...prev]);
      return { trackingId: order.trackingId };
    } catch {
      return { trackingId: null };
    }
  }

  async function updateShipment(updated) {
    const status = updated.status?.toLowerCase() || "processing";
    const withTimeline = {
      ...updated,
      status,
      timeline: buildTimeline(status, updated.origin, updated.dest),
    };

    // Send status exactly as selected — the API may be case-sensitive
    await updateOrder(updated._id, {
      customerName: updated.customer,
      weight: parseFloat(updated.weight) || 0,
      origin: updated.origin,
      destination: updated.dest,
      carrier: updated.carrier,
      status: updated.status, // send raw, not lowercased
      estimatedDate: updated.estimatedDelivery || "",
    });

    setShipments((prev) => prev.map((s) => (s.id === updated.id ? withTimeline : s)));
  }

  async function deleteShipment(id) {
    const shipment = shipments.find((s) => s.id === id);
    try {
      if (shipment?._id) await deleteOrder(shipment._id);
    } catch { /* delete locally even if API fails */ }
    setShipments((prev) => prev.filter((s) => s.id !== id));
  }

  function getShipmentById(trackingId) {
    return shipments.find((s) => s.id === trackingId.toUpperCase()) || null;
  }

  return (
    <ShipmentsContext.Provider value={{ shipments, loading, addShipment, updateShipment, deleteShipment, getShipmentById }}>
      {children}
    </ShipmentsContext.Provider>
  );
}

export function useShipments() {
  return useContext(ShipmentsContext);
}
