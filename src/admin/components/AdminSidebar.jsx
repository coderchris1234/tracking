import { NavLink, useNavigate } from "react-router-dom";
import {
  MdDashboard, MdLocalShipping, MdPeople, MdSettings,
  MdLogout, MdClose, MdMenu,
} from "react-icons/md";
import { FaTruck } from "react-icons/fa";
import { useAuth } from "../../context/useAuth.js";
import "./AdminSidebar.css";

const navItems = [
  { to: "/admin",           icon: <MdDashboard size={20} />,      label: "Dashboard",  end: true },
  { to: "/admin/shipments", icon: <MdLocalShipping size={20} />,  label: "Shipments" },
  { to: "/admin/customers", icon: <MdPeople size={20} />,         label: "Customers" },
  { to: "/admin/settings",  icon: <MdSettings size={20} />,       label: "Settings" },
];

export default function AdminSidebar({ collapsed, onToggle }) {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/admin/login");
  }

  return (
    <aside className={`admin-sidebar${collapsed ? " collapsed" : ""}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <FaTruck size={20} color="#f97316" />
          {!collapsed && <span>SwiftShip</span>}
        </div>
        <button className="sidebar-toggle" onClick={onToggle} aria-label="Toggle sidebar">
          {collapsed ? <MdMenu size={20} /> : <MdClose size={20} />}
        </button>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
            title={collapsed ? item.label : undefined}
          >
            <span className="sidebar-link-icon">{item.icon}</span>
            {!collapsed && <span className="sidebar-link-label">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        {!collapsed && (
          <div className="sidebar-user">
            <div className="sidebar-avatar">{user?.name?.[0] ?? "A"}</div>
            <div className="sidebar-user-info">
              <p className="sidebar-user-name">{user?.name ?? "Admin"}</p>
              <p className="sidebar-user-role">{user?.role ?? "Administrator"}</p>
            </div>
          </div>
        )}
        <button className="sidebar-logout" onClick={handleLogout} title="Logout">
          <MdLogout size={18} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
