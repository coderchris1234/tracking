import { useState } from "react";
import { MdSearch, MdNotifications, MdClose } from "react-icons/md";
import { useAuth } from "../../context/useAuth.js";
import "./AdminTopbar.css";

export default function AdminTopbar() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");

  return (
    <header className="admin-topbar">
      <div className="topbar-search">
        <MdSearch size={18} color="#9ca3af" />
        <input
          type="text"
          placeholder="Search shipments, customers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search"
        />
        {search && (
          <button onClick={() => setSearch("")} aria-label="Clear search">
            <MdClose size={16} color="#9ca3af" />
          </button>
        )}
      </div>

      <div className="topbar-right">
        <button className="topbar-notif" aria-label="Notifications">
          <MdNotifications size={22} color="#6b7280" />
          <span className="notif-badge">3</span>
        </button>
        <div className="topbar-user">
          <div className="topbar-avatar">{user?.name?.[0] ?? "A"}</div>
          <div className="topbar-user-info">
            <p className="topbar-user-name">{user?.name ?? "Admin"}</p>
            <p className="topbar-user-role">{user?.role ?? "Administrator"}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
