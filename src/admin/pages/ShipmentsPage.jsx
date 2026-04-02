import { useState } from "react";
import { MdSearch, MdAdd, MdFilterList, MdEdit, MdDelete, MdVisibility } from "react-icons/md";
import { statusColor } from "../../utils/formatters.js";
import { useShipments } from "../../context/ShipmentsContext.jsx";
import ShipmentModal from "../components/ShipmentModal.jsx";
import "./ShipmentsPage.css";

const STATUSES = ["All", "Processing", "In Transit", "Out for Delivery", "Delivered", "On Hold", "Cancelled"];

export default function ShipmentsPage() {
  // Read from shared context — changes here reflect on the public tracking page instantly
  const { shipments, addShipment, updateShipment, deleteShipment } = useShipments();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modal, setModal] = useState(null); // { mode: "view"|"edit"|"create", data? }

  const filtered = shipments.filter((s) => {
    const matchSearch =
      s.id.toLowerCase().includes(search.toLowerCase()) ||
      s.customer.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || s.status === statusFilter;
    return matchSearch && matchStatus;
  });

  function handleDelete(id) {
    if (window.confirm("Delete this shipment?")) {
      deleteShipment(id);
    }
  }

  function handleSave(data) {
    if (modal.mode === "create") {
      addShipment(data);
    } else {
      updateShipment(data);
    }
    setModal(null);
  }

  return (
    <div className="shipments-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Shipments</h1>
          <p className="page-subtitle">{filtered.length} shipments found</p>
        </div>
        <button className="btn-primary" onClick={() => setModal({ mode: "create" })}>
          <MdAdd size={18} /> New Shipment
        </button>
      </div>

      {/* Filters */}
      <div className="shipments-toolbar">
        <div className="toolbar-search">
          <MdSearch size={17} color="#9ca3af" />
          <input
            type="text"
            placeholder="Search by ID or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="toolbar-filters">
          <MdFilterList size={17} color="#6b7280" />
          {STATUSES.map((s) => (
            <button
              key={s}
              className={`filter-chip${statusFilter === s ? " active" : ""}`}
              onClick={() => setStatusFilter(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="table-card">
        <div className="table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Tracking ID</th>
                <th>Customer</th>
                <th>Origin</th>
                <th>Destination</th>
                <th>Carrier</th>
                <th>Weight</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={9} className="td-empty">No shipments found.</td></tr>
              ) : filtered.map((s) => {
                const sc = statusColor(s.status);
                return (
                  <tr key={s.id}>
                    <td className="td-id">{s.id}</td>
                    <td>{s.customer}</td>
                    <td>{s.origin}</td>
                    <td>{s.dest}</td>
                    <td>{s.carrier}</td>
                    <td>{s.weight}</td>
                    <td>
                      <span className="status-pill" style={{ background: sc.bg, color: sc.color }}>
                        {s.status}
                      </span>
                    </td>
                    <td className="td-muted">{s.date}</td>
                    <td>
                      <div className="row-actions">
                        <button title="View" onClick={() => setModal({ mode: "view", data: s })}>
                          <MdVisibility size={17} color="#6b7280" />
                        </button>
                        <button title="Edit" onClick={() => setModal({ mode: "edit", data: s })}>
                          <MdEdit size={17} color="#1a56db" />
                        </button>
                        <button title="Delete" onClick={() => handleDelete(s.id)}>
                          <MdDelete size={17} color="#dc2626" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <ShipmentModal
          mode={modal.mode}
          data={modal.data}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
