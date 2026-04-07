import { useState } from "react";
import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth.js";
import AdminSidebar from "./AdminSidebar.jsx";
import AdminTopbar from "./AdminTopbar.jsx";
import "./AdminLayout.css";

export default function AdminLayout() {
  const { isLoggedIn } = useAuth();
  // Desktop: sidebar collapsed/expanded. Mobile: drawer open/closed
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (!isLoggedIn) return <Navigate to="/admin/login" replace />;

  return (
    <div className="admin-layout">
      {/* Mobile overlay — tap to close drawer */}
      {drawerOpen && (
        <div className="sidebar-overlay" onClick={() => setDrawerOpen(false)} />
      )}

      <AdminSidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
        drawerOpen={drawerOpen}
        onDrawerClose={() => setDrawerOpen(false)}
      />

      <div className="admin-main">
        <AdminTopbar onMenuClick={() => setDrawerOpen((o) => !o)} />
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
