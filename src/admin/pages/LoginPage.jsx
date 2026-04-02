import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { FaTruck } from "react-icons/fa";
import { MdVisibility, MdVisibilityOff } from "react-icons/md";
import { useAuth } from "../../context/useAuth.js";
import "./LoginPage.css";

export default function LoginPage() {
  const { login, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // Already logged in, go to dashboard
  if (isLoggedIn) {
    return <Navigate to="/admin" replace />;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    // TODO: validate credentials against real API
    login(email, password);
    navigate("/admin");
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <FaTruck size={24} color="#f97316" />
          <span>SwiftShip</span>
        </div>

        <h1 className="login-title">Admin Login</h1>
        <p className="login-subtitle">Sign in to manage shipments and customers.</p>

        {error && <div className="login-error">{error}</div>}

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="admin@swiftship.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <MdVisibilityOff size={18} /> : <MdVisibility size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="login-btn">
            Sign In
          </button>
        </form>

        <p className="login-back">
          <a href="/">← Back to main site</a>
        </p>
      </div>
    </div>
  );
}
