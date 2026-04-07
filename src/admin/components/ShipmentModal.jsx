import { useState } from "react";
import { MdClose, MdContentCopy, MdCheck } from "react-icons/md";
import { statusColor } from "../../utils/formatters";
import "./ShipmentModal.css";

const STATUSES = ["processing", "shipped", "in transit", "out for delivery", "delivered", "on hold", "cancelled"];
const CARRIERS = ["dhl", "fedex", "ups", "usps", "shipengine"];

const empty = {
  customer: "", origin: "", dest: "", carrier: "dhl", weight: "", estimatedDate: "",
};

export default function ShipmentModal({ mode, data, onClose, onSave }) {
  const [form, setForm] = useState(
    mode === "create" ? empty : { ...data, weight: data?.weight || "" }
  );
  const [createdTrackingId, setCreatedTrackingId] = useState(null); // shown after successful create
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const readOnly = mode === "view";
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    const result = await onSave(form, mode);
    setLoading(false);
    // If create returned a tracking ID, show the success screen
    if (mode === "create" && result?.trackingId) {
      setCreatedTrackingId(result.trackingId);
    }
  }

  function handleCopy() {
    navigator.clipboard.writeText(createdTrackingId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const sc = statusColor(form.status || "Processing");

  // ── Success screen after order creation ──
  if (createdTrackingId) {
    return (
      <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div className="modal">
          <div className="modal-header">
            <h2 className="modal-title">Order Created</h2>
            <button className="modal-close" onClick={onClose} aria-label="Close">
              <MdClose size={20} />
            </button>
          </div>
          <div className="modal-success">
            <div className="success-icon">✓</div>
            <p className="success-msg">Shipment created successfully!</p>
            <p className="success-sub">Share this tracking ID with the customer:</p>
            <div className="tracking-id-box">
              <span>{createdTrackingId}</span>
              <button onClick={handleCopy} title="Copy">
                {copied ? <MdCheck size={18} color="#16a34a" /> : <MdContentCopy size={18} />}
              </button>
            </div>
            <button className="btn-primary" onClick={onClose}>Done</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">
            {mode === "create" ? "New Shipment" : mode === "edit" ? "Edit Shipment" : "Shipment Details"}
          </h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <MdClose size={20} />
          </button>
        </div>

        {/* View mode: show tracking ID + status badge */}
        {mode === "view" && (
          <div className="modal-status-row">
            <span className="status-pill" style={{ background: sc.bg, color: sc.color }}>
              {form.status}
            </span>
            <span className="modal-id">{form.id}</span>
          </div>
        )}

        <form className="modal-form" onSubmit={handleSubmit}>
          {/* Tracking ID — read-only in edit/view, hidden in create (auto-generated) */}
          {mode !== "create" && (
            <div className="form-row">
              <Field label="Tracking ID" value={form.id} readOnly />
              <Field label="Customer Name" value={form.customer} onChange={(v) => set("customer", v)} readOnly={readOnly} required />
            </div>
          )}
          {mode === "create" && (
            <div className="form-row">
              <Field label="Customer Name" value={form.customer} onChange={(v) => set("customer", v)} required />
            </div>
          )}

          <div className="form-row">
            <Field label="Origin" value={form.origin} onChange={(v) => set("origin", v)} readOnly={readOnly} required />
            <Field label="Destination" value={form.dest} onChange={(v) => set("dest", v)} readOnly={readOnly} required />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Carrier</label>
              {readOnly ? (
                <input value={form.carrier} readOnly />
              ) : (
                <select value={form.carrier} onChange={(e) => set("carrier", e.target.value)}>
                  {CARRIERS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              )}
            </div>
            <Field label="Weight (kg)" value={form.weight} onChange={(v) => set("weight", v)} readOnly={readOnly} placeholder="e.g. 2.4" />
          </div>

          {/* estimatedDate — shown on create and edit */}
          {mode !== "view" && (
            <div className="form-row">
              <Field
                label="Estimated Delivery Date"
                value={form.estimatedDate || form.estimatedDelivery || ""}
                onChange={(v) => set("estimatedDate", v)}
                placeholder="e.g. 2026-04-10"
              />
            </div>
          )}
          {mode === "view" && (
            <div className="form-row">
              <Field label="Estimated Delivery" value={form.estimatedDelivery || form.estimatedDate || "—"} readOnly />
            </div>
          )}

          {/* Status only shown on edit/view, not create */}
          {mode !== "create" && (
            <div className="form-row">
              <div className="form-group">
                <label>Status</label>
                {readOnly ? (
                  <input value={form.status} readOnly />
                ) : (
                  <select value={form.status} onChange={(e) => set("status", e.target.value)}>
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                )}
              </div>
              <Field label="Date" value={form.date || ""} onChange={(v) => set("date", v)} readOnly={readOnly} placeholder="e.g. Mar 31, 2026" />
            </div>
          )}

          {!readOnly && (
            <div className="modal-actions">
              <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? <span className="btn-spinner" /> : mode === "create" ? "Create Shipment" : "Save Changes"}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, readOnly, required, placeholder }) {
  return (
    <div className="form-group">
      <label>{label}</label>
      <input
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        readOnly={readOnly}
        required={required}
        placeholder={placeholder}
      />
    </div>
  );
}
