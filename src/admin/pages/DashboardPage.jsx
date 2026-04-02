import { useState } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";
import {
  MdLocalShipping, MdCheckCircle, MdPending,
  MdTrendingUp, MdAccessTime,
} from "react-icons/md";
import { FaTruck } from "react-icons/fa";
import StatCard from "../components/StatCard";
import { statusColor } from "../../utils/formatters";
import "./DashboardPage.css";

// ── Mock data (replace with real API calls via getDashboardStats) ──────────
const shipmentTrend = [
  { month: "Oct", shipments: 320, delivered: 290 },
  { month: "Nov", shipments: 410, delivered: 380 },
  { month: "Dec", shipments: 520, delivered: 470 },
  { month: "Jan", shipments: 390, delivered: 360 },
  { month: "Feb", shipments: 480, delivered: 440 },
  { month: "Mar", shipments: 610, delivered: 570 },
];

const statusBreakdown = [
  { name: "Delivered",        value: 570, color: "#16a34a" },
  { name: "In Transit",       value: 180, color: "#1a56db" },
  { name: "Processing",       value: 60,  color: "#eab308" },
  { name: "Out for Delivery", value: 45,  color: "#f97316" },
  { name: "On Hold",          value: 15,  color: "#9ca3af" },
];

const recentShipments = [
  { id: "TRK001234567", customer: "James Okafor",    origin: "Lagos",    dest: "Accra",    status: "In Transit",  date: "Mar 31, 2026" },
  { id: "TRK987654321", customer: "Amina Diallo",    origin: "Nairobi",  dest: "Cairo",    status: "Delivered",   date: "Mar 30, 2026" },
  { id: "TRK555000111", customer: "Chidi Nwosu",     origin: "Abuja",    dest: "London",   status: "Processing",  date: "Mar 31, 2026" },
  { id: "TRK112233445", customer: "Fatima Al-Amin",  origin: "Dubai",    dest: "Lagos",    status: "In Transit",  date: "Mar 29, 2026" },
  { id: "TRK998877665", customer: "Kwame Mensah",    origin: "Accra",    dest: "New York", status: "Delivered",   date: "Mar 28, 2026" },
];
// ──────────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Welcome back — here's what's happening today.</p>
        </div>
        <span className="page-date">March 31, 2026</span>
      </div>

      {/* Stat cards */}
      <div className="stats-grid">
        <StatCard icon={<MdLocalShipping size={22} />} label="Total Shipments" value="1,284" change={12} changeType="up" color="#1a56db" />
        <StatCard icon={<MdCheckCircle size={22} />}   label="Delivered"       value="570"   change={8}  changeType="up" color="#16a34a" />
        <StatCard icon={<FaTruck size={20} />}         label="In Transit"      value="180"   change={3}  changeType="up" color="#f97316" />
        <StatCard icon={<MdPending size={22} />}       label="Processing"      value="60"    change={5}  changeType="down" color="#eab308" />
        <StatCard icon={<MdTrendingUp size={22} />}    label="Revenue (USD)"   value="$84.2k" change={18} changeType="up" color="#9333ea" />
        <StatCard icon={<MdAccessTime size={22} />}    label="Avg. Delivery"   value="3.2 days" color="#0891b2" />
      </div>

      {/* Charts row */}
      <div className="charts-row">
        <div className="chart-card wide">
          <h3 className="chart-title">Shipment Trend</h3>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={shipmentTrend} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="shipGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1a56db" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1a56db" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="delGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16a34a" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 13 }} />
              <Area type="monotone" dataKey="shipments" stroke="#1a56db" strokeWidth={2} fill="url(#shipGrad)" name="Total" />
              <Area type="monotone" dataKey="delivered"  stroke="#16a34a" strokeWidth={2} fill="url(#delGrad)"  name="Delivered" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Status Breakdown</h3>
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
        </div>
      </div>

      {/* Recent shipments table */}
      <div className="table-card">
        <div className="table-card-header">
          <h3 className="chart-title">Recent Shipments</h3>
          <a href="/admin/shipments" className="view-all-link">View all →</a>
        </div>
        <div className="table-wrap">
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
        </div>
      </div>
    </div>
  );
}
