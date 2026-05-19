import { NavLink, useNavigate } from "react-router-dom";
import {
  MdDashboard, MdLocalShipping,
  MdLogout, MdClose, MdMenu,
} from "react-icons/md";
import { FaTruck } from "react-icons/fa";
import { useAuth } from "../../context/useAuth.js";
import "./AdminSidebar.css";

const navItems = [
  { to: "/admin",           icon: <MdDashboard size={20} />,     label: "Dashboard", end: true },
  { to: "/admin/shipments", icon: <MdLocalShipping size={20} />, label: "Shipments" },
];

export default function AdminSidebar({ collapsed, onToggle, drawerOpen, onDrawerClose }) {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/admin/login");
  }

  function handleNavClick() {
    // Close drawer on mobile after navigating
    onDrawerClose();
  }

  return (
    <aside className={`admin-sidebar${collapsed ? " collapsed" : ""}${drawerOpen ? " drawer-open" : ""}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <FaTruck size={20} color="#f97316" />
          {!collapsed && <span>Globe Line Express</span>}
        </div>
        {/* Desktop toggle */}
        <button className="sidebar-toggle desktop-only" onClick={onToggle} aria-label="Toggle sidebar">
          {collapsed ? <MdMenu size={20} /> : <MdClose size={20} />}
        </button>
        {/* Mobile close */}
        <button className="sidebar-toggle mobile-only" onClick={onDrawerClose} aria-label="Close menu">
          <MdClose size={20} />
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
            onClick={handleNavClick}
          >
            <span className="sidebar-link-icon">{item.icon}</span>
            <span className="sidebar-link-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-avatar">{user?.name?.[0] ?? "A"}</div>
          <div className="sidebar-user-info">
            <p className="sidebar-user-name">{user?.name ?? "Admin"}</p>
            <p className="sidebar-user-role">{user?.role ?? "Administrator"}</p>
          </div>
        </div>
        <button className="sidebar-logout" onClick={handleLogout}>
          <MdLogout size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
