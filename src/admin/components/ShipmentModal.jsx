import { useState } from "react";
import { MdClose } from "react-icons/md";
import { statusColor } from "../../utils/formatters";
import "./ShipmentModal.css";

const STATUSES = ["Processing", "In Transit", "Out for Delivery", "Delivered", "On Hold", "Cancelled"];
const CARRIERS = ["DHL", "FedEx", "ShipEngine", "UPS", "USPS"];

const empty = {
  id: "", customer: "", origin: "", dest: "",
  carrier: "DHL", weight: "", status: "Processing", date: "",
};

export default function ShipmentModal({ mode, data, onClose, onSave }) {
  const [form, setForm] = useState(data ?? empty);
  const readOnly = mode === "view";

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  const sc = statusColor(form.status);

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

        {mode === "view" && (
          <div className="modal-status-row">
            <span className="status-pill" style={{ background: sc.bg, color: sc.color }}>
              {form.status}
            </span>
            <span className="modal-id">{form.id}</span>
          </div>
        )}

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <Field label="Tracking ID" value={form.id} onChange={(v) => set("id", v)} readOnly={readOnly || mode === "edit"} required />
            <Field label="Customer Name" value={form.customer} onChange={(v) => set("customer", v)} readOnly={readOnly} required />
          </div>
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
                  {CARRIERS.map((c) => <option key={c}>{c}</option>)}
                </select>
              )}
            </div>
            <Field label="Weight" value={form.weight} onChange={(v) => set("weight", v)} readOnly={readOnly} placeholder="e.g. 2.4 kg" />
          </div>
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
            <Field label="Date" value={form.date} onChange={(v) => set("date", v)} readOnly={readOnly} placeholder="e.g. Mar 31, 2026" />
          </div>

          {!readOnly && (
            <div className="modal-actions">
              <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn-primary">
                {mode === "create" ? "Create Shipment" : "Save Changes"}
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
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        readOnly={readOnly}
        required={required}
        placeholder={placeholder}
      />
    </div>
  );
}
