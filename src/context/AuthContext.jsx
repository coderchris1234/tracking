import { useState } from "react";
import { AuthContext } from "./authContext.js";
import { loginAdmin } from "../api/shipmentService.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("admin_logged_in");
    return saved ? JSON.parse(localStorage.getItem("admin_user") || "null") : null;
  });
  const [loginError, setLoginError] = useState("");

  async function login(companyEmail, password) {
    setLoginError("");
    try {
      await loginAdmin(companyEmail, password);
      // API doesn't return a token — just mark the session as active
      const userData = { email: companyEmail, name: "Admin", role: "Administrator" };
      localStorage.setItem("admin_logged_in", "true");
      localStorage.setItem("admin_user", JSON.stringify(userData));
      setUser(userData);
      return true;
    } catch (err) {
      const msg = err.response?.data?.message || "Invalid email or password.";
      setLoginError(msg);
      return false;
    }
  }

  function logout() {
    localStorage.removeItem("admin_logged_in");
    localStorage.removeItem("admin_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loginError, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}
