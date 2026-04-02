import { useState } from "react";
import { AuthContext } from "./authContext.js";

// Mock admin user — replace with real API response later
const MOCK_USER = {
  name: "Admin User",
  email: "admin@swiftship.com",
  role: "Administrator",
};

export function AuthProvider({ children }) {
  // Check if already logged in from a previous session
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("admin_token");
    return saved ? MOCK_USER : null;
  });

  function login() {
    // TODO: call loginAdmin(email, password) from api/shipmentService.js
    localStorage.setItem("admin_token", "mock-token");
    setUser(MOCK_USER);
  }

  function logout() {
    localStorage.removeItem("admin_token");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}
