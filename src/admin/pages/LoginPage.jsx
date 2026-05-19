import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { FaTruck } from "react-icons/fa";
import { MdVisibility, MdVisibilityOff } from "react-icons/md";
import { useAuth } from "../../context/useAuth.js";
import "./LoginPage.css";

export default function LoginPage() {
  const { login, loginError, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  if (isLoggedIn) return <Navigate to="/admin" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    const ok = await login(email, password);
    setLoading(false);
    if (ok) navigate("/admin");
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <FaTruck size={24} color="#f97316" />
          <span>Globe Line Express</span>
        </div>

        <h1 className="login-title">Admin Login</h1>
        <p className="login-subtitle">Sign in to manage shipments and customers.</p>

        {loginError && <div className="login-error">{loginError}</div>}

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="email">Company Email</label>
            <input
              id="email"
              // type="email"
              placeholder="admin@globelineexpress.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="password">Password</label>
            <div className="pw-wrap">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password">
                {showPassword ? <MdVisibilityOff size={18} /> : <MdVisibility size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? <span className="login-spinner" /> : "Sign In"}
          </button>
        </form>

        <p className="login-back"><a href="/">← Back to main site</a></p>
      </div>
    </div>
  );
}
