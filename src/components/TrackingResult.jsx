import { useEffect, useState } from "react";
import { trackOrder } from "../api/shipmentService.js";
import { useShipments } from "../context/ShipmentsContext.jsx";
import {
  FaMapMarkerAlt, FaCalendarAlt, FaPlane,
  FaFlagCheckered, FaTruck, FaWeightHanging, FaArrowRight, FaCheck
} from "react-icons/fa";
import { MdOutlineInbox } from "react-icons/md";
import "./TrackingResult.css";

const statusColors = {
  "delivered":         { bg: "#dcfce7", color: "#16a34a", dot: "#22c55e" },
  "in transit":        { bg: "#dbeafe", color: "#1d4ed8", dot: "#3b82f6" },
  "processing":        { bg: "#fef9c3", color: "#a16207", dot: "#eab308" },
  "shipped":           { bg: "#e0f2fe", color: "#0369a1", dot: "#0ea5e9" },
  "out for delivery":  { bg: "#ffedd5", color: "#c2410c", dot: "#f97316" },
  "on hold":           { bg: "#f3f4f6", color: "#6b7280", dot: "#9ca3af" },
  "cancelled":         { bg: "#fee2e2", color: "#dc2626", dot: "#ef4444" },
};

const STEPS = [
  { label: "Order Placed",     status: "processing" },
  { label: "Shipped",          status: "shipped" },
  { label: "In Transit",       status: "in transit" },
  { label: "Out for Delivery", status: "out for delivery" },
  { label: "Delivered",        status: "delivered" },
];

function normalizeStatus(raw) {
  if (!raw) return "processing";
  const map = {
    "pending": "processing", "processing": "processing",
    "shipped": "shipped",
    "in transit": "in transit", "in_transit": "in transit",
    "out for delivery": "out for delivery", "out_for_delivery": "out for delivery",
    "delivered": "delivered",
    "on hold": "on hold", "on_hold": "on hold",
    "cancelled": "cancelled", "canceled": "cancelled",
  };
  return map[raw.toLowerCase()] || raw.toLowerCase();
}

function buildTimeline(status, origin, dest) {
  if (status === "cancelled") {
    return [{ step: "Order Cancelled", location: "—", completed: false, active: true, special: "cancelled" }];
  }
  if (status === "on hold") {
    return [{ step: "Order On Hold", location: "—", completed: false, active: true, special: "hold" }];
  }

  const activeIndex = STEPS.findIndex((s) => s.status === status);
  const resolved = activeIndex === -1 ? 0 : activeIndex;
  return STEPS.map((s, i) => ({
    step: s.label,
    location: i === 0 ? origin : i === STEPS.length - 1 ? dest : "—",
    completed: i < resolved,
    active: i === resolved,
  }));
}

export default function TrackingResult({ trackingId, onReset }) {
  const { getShipmentById } = useShipments();
  const [state, setState] = useState({ loading: true, result: null, notFound: false });

  useEffect(() => {
    let cancelled = false;

    async function fetchTracking() {
      if (!cancelled) setState({ loading: true, result: null, notFound: false });
      // 1. Try live API first — always gets the latest status
      try {
        const res = await trackOrder(trackingId);
        const order = res.data || res;
        if (!cancelled && order && order.trackingId) {
          const status = normalizeStatus(order.status);
          setState({
            loading: false,
            notFound: false,
            result: {
              id: order.trackingId,
              customer: order.customerName,
              origin: order.origin,
              dest: order.destination,
              status,
              weight: order.weight ? `${order.weight} kg` : "—",
              carrier: order.carrier,
              currentLocation: order.origin,
              estimatedDelivery: order.estimatedDate || "—",
              timeline: buildTimeline(status, order.origin, order.destination),
            },
          });
          return;
        }
      } catch {
        // fall through to context
      }

      // 2. Fall back to in-memory context
      if (!cancelled) {
        const contextResult = getShipmentById(trackingId);
        setState({
          loading: false,
          result: contextResult || null,
          notFound: !contextResult,
        });
      }
    }

    fetchTracking();
    return () => { cancelled = true; };
  }, [trackingId]); // eslint-disable-line react-hooks/exhaustive-deps

  const { loading, result, notFound } = state;

  if (loading) return <LoadingState />;
  if (notFound || !result) return <NotFound trackingId={trackingId} onReset={onReset} />;

  const statusStyle = statusColors[result.status] || statusColors["Processing"];

  // If timeline is missing or empty, build it from the current status
  const timeline = (result.timeline && result.timeline.length > 0)
    ? result.timeline
    : buildTimeline(result.status, result.origin, result.dest || result.destination);

  return (
    <section className="tracking-result" id="track-result">
      <div className="tr-header">
        <div>
          <p className="tr-label">Tracking ID</p>
          <h2 className="tr-id">{result.id}</h2>
        </div>
        <div className="tr-header-right">
          <span className="tr-status-badge" style={{ background: statusStyle.bg, color: statusStyle.color }}>
            <span className="tr-status-dot" style={{ background: statusStyle.dot }} />
            {result.status}
          </span>
          <button className="tr-reset-btn" onClick={onReset}>
            Track Another <FaArrowRight size={12} style={{ marginLeft: 4 }} />
          </button>
        </div>
      </div>

      <div className="tr-info-grid">
        <InfoCard icon={<FaMapMarkerAlt color="#1a56db" size={20} />} label="Current Location" value={result.currentLocation} />
        <InfoCard icon={<FaCalendarAlt color="#f97316" size={20} />} label="Est. Delivery" value={result.estimatedDelivery} highlight />
        <InfoCard icon={<FaPlane color="#1a56db" size={20} />} label="Origin" value={result.origin} />
        <InfoCard icon={<FaFlagCheckered color="#1a56db" size={20} />} label="Destination" value={result.dest || result.destination} />
        <InfoCard icon={<FaTruck color="#1a56db" size={20} />} label="Carrier" value={result.carrier} />
        <InfoCard icon={<FaWeightHanging color="#1a56db" size={20} />} label="Weight" value={result.weight} />
      </div>

      <div className="tr-timeline-section">
        <h3 className="tr-timeline-title">Shipment Progress</h3>
        <div className="tr-timeline">
          {timeline.map((step, i) => (
            <TimelineStep key={i} step={step} isLast={i === timeline.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon, label, value, highlight }) {
  return (
    <div className={`tr-info-card${highlight ? " highlight" : ""}`}>
      <span className="tr-info-icon">{icon}</span>
      <div>
        <p className="tr-info-label">{label}</p>
        <p className="tr-info-value">{value || "—"}</p>
      </div>
    </div>
  );
}

function TimelineStep({ step, isLast }) {
  // Special single-step for cancelled / on hold
  if (step.special) {
    return (
      <div className={`tl-step tl-special tl-special-${step.special}`}>
        <div className="tl-left">
          <div className="tl-icon-wrap tl-special-icon">
            {step.special === "cancelled" ? "✕" : "⏸"}
          </div>
        </div>
        <div className="tl-content">
          <p className="tl-step-name">{step.step}</p>
        </div>
      </div>
    );
  }

  const state = step.active ? "active" : step.completed ? "completed" : "pending";
  return (
    <div className={`tl-step tl-${state}`}>
      <div className="tl-left">
        <div className="tl-icon-wrap">
          {state === "completed" ? <FaCheck size={12} color="#fff" /> :
           state === "active"    ? <div className="tl-active-dot" /> :
                                   <div className="tl-pending-dot" />}
        </div>
        {!isLast && <div className="tl-line" />}
      </div>
      <div className="tl-content">
        <p className="tl-step-name">{step.step}</p>
        {step.location && step.location !== "—" && (
          <p className="tl-location">{step.location}</p>
        )}
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="tr-loading">
      <div className="tr-spinner" />
      <p>Fetching shipment details...</p>
    </div>
  );
}

function NotFound({ trackingId, onReset }) {
  return (
    <div className="tr-not-found">
      <MdOutlineInbox size={56} color="#d1d5db" />
      <h3>No shipment found</h3>
      <p>We couldn't find a shipment for <strong>{trackingId}</strong>.</p>
      <button className="tr-reset-btn" onClick={onReset}>Try Again</button>
    </div>
  );
}
