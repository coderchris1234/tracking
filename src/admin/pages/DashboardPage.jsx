import { useEffect, useState } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";
import {
  MdLocalShipping, MdCheckCircle, MdPending, MdInbox,
} from "react-icons/md";
import { FaTruck } from "react-icons/fa";
import StatCard from "../components/StatCard";
import { statusColor } from "../../utils/formatters";
import { useShipments } from "../../context/ShipmentsContext.jsx";
import { getDashboardMetrics } from "../../api/shipmentService.js";
import "./DashboardPage.css";

export default function DashboardPage() {
  const { shipments, loading: shipmentsLoading } = useShipments();
  const [metrics, setMetrics] = useState(null);
  const [metricsLoading, setMetricsLoading] = useState(true);

  useEffect(() => {
    getDashboardMetrics()
      .then((res) => setMetrics(res.data || res))
      .catch(() => setMetrics(null))
      .finally(() => setMetricsLoading(false));
  }, []);

  // Derive stat values — use API metrics if available, fall back to counting shipments
  const total      = metrics?.totalShipments ?? shipments.length;
  const delivered  = metrics?.delivered      ?? shipments.filter((s) => s.status === "Delivered").length;
  const inTransit  = metrics?.inTransit      ?? shipments.filter((s) => s.status === "In Transit").length;
  const processing = metrics?.processing     ?? shipments.filter((s) => s.status === "Processing").length;

  // Pie chart — built from real metrics
  const statusBreakdown = [
    { name: "Delivered",        value: delivered,                                                          color: "#16a34a" },
    { name: "In Transit",       value: inTransit,                                                          color: "#1a56db" },
    { name: "Processing",       value: processing,                                                         color: "#eab308" },
    { name: "Out for Delivery", value: shipments.filter((s) => s.status === "Out for Delivery").length,    color: "#f97316" },
    { name: "On Hold",          value: shipments.filter((s) => s.status === "On Hold").length,             color: "#9ca3af" },
  ].filter((s) => s.value > 0); // hide zero-value slices

  // Area chart — show the 4 key metrics as a single snapshot bar
  const trendData = metricsLoading ? [] : [
    { label: "Total",      value: total },
    { label: "Delivered",  value: delivered },
    { label: "In Transit", value: inTransit },
    { label: "Processing", value: processing },
  ];

  // Recent shipments from context
  const recentShipments = shipments.slice(0, 5);

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Welcome back — here's what's happening today.</p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="stats-grid">
        <StatCard icon={<MdLocalShipping size={22} />} label="Total Shipments" value={metricsLoading ? "—" : total}      color="#1a56db" />
        <StatCard icon={<MdCheckCircle size={22} />}   label="Delivered"       value={metricsLoading ? "—" : delivered}  color="#16a34a" />
        <StatCard icon={<FaTruck size={20} />}         label="In Transit"      value={metricsLoading ? "—" : inTransit}  color="#f97316" />
        <StatCard icon={<MdPending size={22} />}       label="Processing"      value={metricsLoading ? "—" : processing} color="#eab308" />
      </div>

      {/* Charts row */}
      <div className="charts-row">
        <div className="chart-card wide">
          <h3 className="chart-title">Shipment Overview</h3>
          {metricsLoading ? (
            <div className="chart-loading"><div className="table-spinner" /></div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={trendData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="valGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#1a56db" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#1a56db" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 13 }} />
                <Area type="monotone" dataKey="value" stroke="#1a56db" strokeWidth={2} fill="url(#valGrad)" name="Count" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Status Breakdown</h3>
          {metricsLoading ? (
            <div className="chart-loading"><div className="table-spinner" /></div>
          ) : statusBreakdown.length === 0 ? (
            <div className="chart-loading"><p style={{ color: "#9ca3af", fontSize: "0.85rem" }}>No data yet</p></div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={statusBreakdown} cx="50%" cy="45%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                  {statusBreakdown.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 13 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Recent shipments table */}
      <div className="table-card">
        <div className="table-card-header">
          <h3 className="chart-title">Recent Shipments</h3>
          <a href="/admin/shipments" className="view-all-link">View all →</a>
        </div>
        <div className="table-wrap">
          {shipmentsLoading ? (
            <div className="table-empty">
              <div className="table-spinner" />
              <p>Loading shipments...</p>
            </div>
          ) : recentShipments.length === 0 ? (
            <div className="table-empty">
              <MdInbox size={40} color="#d1d5db" />
              <p>No recent shipments</p>
            </div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Tracking ID</th>
                  <th>Customer</th>
                  <th>Origin</th>
                  <th>Destination</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentShipments.map((s) => {
                  const sc = statusColor(s.status);
                  return (
                    <tr key={s.id}>
                      <td className="td-id">{s.id}</td>
                      <td>{s.customer}</td>
                      <td>{s.origin}</td>
                      <td>{s.dest}</td>
                      <td>
                        <span className="status-pill" style={{ background: sc.bg, color: sc.color }}>
                          {s.status}
                        </span>
                      </td>
                      <td className="td-muted">{s.date}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
