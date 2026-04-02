import { useState } from "react";
import { FaBoxOpen, FaArrowRight } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import "./Hero.css";

export default function Hero({ onTrack }) {
  const [trackingId, setTrackingId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (trackingId.trim()) onTrack(trackingId.trim());
  };

  return (
    <section className="hero" id="home">
      <div className="hero-bg-shapes" aria-hidden="true">
        <div className="shape shape-1" />
        <div className="shape shape-2" />
        <div className="shape shape-3" />
      </div>

      <div className="hero-content">
        <div className="hero-badge">Real-Time Tracking</div>
        <h1 className="hero-title">
          Track Your Shipment<br />
          <span className="hero-accent">in Real-Time</span>
        </h1>
        <p className="hero-subtitle">
          Enter your tracking ID to get instant updates on your package's location, status, and estimated delivery.
        </p>

        <form className="hero-form" onSubmit={handleSubmit} id="track">
          <div className="hero-input-wrap">
            <FaBoxOpen className="hero-input-icon" color="#9ca3af" size={18} />
            <input
              type="text"
              className="hero-input"
              placeholder="Enter tracking ID (e.g. TRK001234567)"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              aria-label="Tracking ID"
            />
          </div>
          <button type="submit" className="hero-btn">
            Track Package
            <FaArrowRight size={15} />
          </button>
        </form>

        <p className="hero-hint">
          Try: <button className="hint-btn" onClick={() => onTrack("TRK001234567")}>TRK001234567</button>,{" "}
          <button className="hint-btn" onClick={() => onTrack("TRK987654321")}>TRK987654321</button>, or{" "}
          <button className="hint-btn" onClick={() => onTrack("TRK555000111")}>TRK555000111</button>
        </p>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="hero-map-card">
          <div className="map-dots">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="map-dot" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
          <div className="map-route">
            <div className="route-point origin">
              <div className="route-dot" />
              <span>New York</span>
            </div>
            <div className="route-line">
              <div className="route-truck">🚚</div>
            </div>
            <div className="route-point dest">
              <div className="route-dot dest-dot" />
              <span>Los Angeles</span>
            </div>
          </div>
          <div className="map-status-badge">
            <MdLocationOn size={16} color="#4ade80" />
            In Transit · Dallas, TX
          </div>
        </div>
      </div>
    </section>
  );
}
