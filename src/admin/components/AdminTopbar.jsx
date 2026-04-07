import { MdMenu } from "react-icons/md";
import { useAuth } from "../../context/useAuth.js";
import "./AdminTopbar.css";

export default function AdminTopbar({ onMenuClick }) {
  const { user } = useAuth();

  return (
    <header className="admin-topbar">
      <button className="topbar-hamburger" onClick={onMenuClick} aria-label="Open menu">
        <MdMenu size={24} color="#374151" />
      </button>

      <div className="topbar-right">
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
