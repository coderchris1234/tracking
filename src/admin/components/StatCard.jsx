import "./StatCard.css";

export default function StatCard({ icon, label, value, change, changeType = "up", color = "#1a56db" }) {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ background: color + "18", color }}>
        {icon}
      </div>
      <div className="stat-body">
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value}</p>
        {change !== undefined && (
          <p className={`stat-change ${changeType}`}>
            {changeType === "up" ? "▲" : "▼"} {change}% vs last month
          </p>
        )}
      </div>
    </div>
  );
}
