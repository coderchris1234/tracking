import { useEffect, useState } from "react";
import { useShipments } from "../context/ShipmentsContext.jsx";
import {
  FaCheckCircle, FaMapMarkerAlt, FaCalendarAlt, FaPlane,
  FaFlagCheckered, FaTruck, FaWeightHanging, FaArrowRight, FaCheck
} from "react-icons/fa";
import { MdOutlineInbox } from "react-icons/md";
import "./TrackingResult.css";

const statusColors = {
  "Delivered": { bg: "#dcfce7", color: "#16a34a", dot: "#22c55e" },
  "In Transit": { bg: "#dbeafe", color: "#1d4ed8", dot: "#3b82f6" },
  "Processing": { bg: "#fef9c3", color: "#a16207", dot: "#eab308" },
  "Out for Delivery": { bg: "#ffedd5", color: "#c2410c", dot: "#f97316" },
};

export default function TrackingResult({ trackingId, onReset }) {
  const { getShipmentById } = useShipments();
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    setResult(null);
    // Simulate a small network delay, then look up from shared context
    const timer = setTimeout(() => {
      const data = getShipmentById(trackingId);
      if (data) setResult(data);
      else setNotFound(true);
      setLoading(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, [trackingId, getShipmentById]);

  if (loading) return <LoadingState />;
  if (notFound) return <NotFound trackingId={trackingId} onReset={onReset} />;

  const statusStyle = statusColors[result.status] || statusColors["In Transit"];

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
        <InfoCard icon={<FaFlagCheckered color="#1a56db" size={20} />} label="Destination" value={result.destination} />
        <InfoCard icon={<FaTruck color="#1a56db" size={20} />} label="Carrier" value={result.carrier} />
        <InfoCard icon={<FaWeightHanging color="#1a56db" size={20} />} label="Weight" value={result.weight} />
      </div>

      <div className="tr-timeline-section">
        <h3 className="tr-timeline-title">Shipment Progress</h3>
        <div className="tr-timeline">
          {result.timeline.map((step, i) => (
            <TimelineStep
              key={i}
              step={step}
              isLast={i === result.timeline.length - 1}
            />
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
        <p className="tr-info-value">{value}</p>
      </div>
    </div>
  );
}

function TimelineStep({ step, isLast }) {
  const state = step.active ? "active" : step.completed ? "completed" : "pending";
  return (
    <div className={`tl-step tl-${state}`}>
      <div className="tl-left">
        <div className="tl-icon-wrap">
          {state === "completed" ? (
            <FaCheck size={12} color="#fff" />
          ) : state === "active" ? (
            <div className="tl-active-dot" />
          ) : (
            <div className="tl-pending-dot" />
          )}
        </div>
        {!isLast && <div className="tl-line" />}
      </div>
      <div className="tl-content">
        <p className="tl-step-name">{step.step}</p>
        {step.location !== "—" && <p className="tl-location">{step.location}</p>}
        {step.date !== "—" && (
          <p className="tl-date">{step.date}{step.time !== "—" ? ` · ${step.time}` : ""}</p>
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
      <p className="tr-nf-hint">Try: TRK001234567, TRK987654321, or TRK555000111</p>
      <button className="tr-reset-btn" onClick={onReset}>Try Again</button>
    </div>
  );
}
