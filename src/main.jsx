import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import { ShipmentsProvider } from "./context/ShipmentsContext.jsx";
import App from "./App.jsx";
import AdminLayout from "./admin/components/AdminLayout.jsx";
import LoginPage from "./admin/pages/LoginPage.jsx";
import DashboardPage from "./admin/pages/DashboardPage.jsx";
import ShipmentsPage from "./admin/pages/ShipmentsPage.jsx";
import CustomersPage from "./admin/pages/CustomersPage.jsx";
import SettingsPage from "./admin/pages/SettingsPage.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <ShipmentsProvider>
        <BrowserRouter>
          <Routes>
            {/* Public site */}
            <Route path="/" element={<App />} />

            {/* Admin auth */}
            <Route path="/admin/login" element={<LoginPage />} />

            {/* Admin dashboard (protected) */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="shipments" element={<ShipmentsPage />} />
              <Route path="customers" element={<CustomersPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ShipmentsProvider>
    </AuthProvider>
  </StrictMode>
);
