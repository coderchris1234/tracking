import { useState } from "react";
import { MdSave, MdVisibility, MdVisibilityOff } from "react-icons/md";
import "./SettingsPage.css";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [showKeys, setShowKeys] = useState({ shipengine: false, dhl: false, fedex: false });

  const [form, setForm] = useState({
    companyName: "SwiftShip",
    supportEmail: "support@swiftship.com",
    supportPhone: "+1 (800) 555-0199",
    apiBaseUrl: "",
    shipEngineKey: "",
    dhlKey: "",
    fedexKey: "",
    defaultCarrier: "ShipEngine",
  });

  function handleChange(field, value) {
    setForm({ ...form, [field]: value });
  }

  function handleSave(e) {
    e.preventDefault();
    // TODO: save settings to backend via API
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  function toggleKey(key) {
    setShowKeys({ ...showKeys, [key]: !showKeys[key] });
  }

  return (
    <div className="settings-page">
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Configure your API keys and company info.</p>
      </div>

      <form className="settings-form" onSubmit={handleSave}>

        {/* Company Info */}
        <div className="settings-section">
          <h3 className="settings-section-title">Company Info</h3>
          <div className="settings-fields">
            <div className="settings-field">
              <label>Company Name</label>
              <input
                type="text"
                value={form.companyName}
                onChange={(e) => handleChange("companyName", e.target.value)}
              />
            </div>
            <div className="settings-field">
              <label>Support Email</label>
              <input
                type="email"
                value={form.supportEmail}
                onChange={(e) => handleChange("supportEmail", e.target.value)}
              />
            </div>
            <div className="settings-field">
              <label>Support Phone</label>
              <input
                type="text"
                value={form.supportPhone}
                onChange={(e) => handleChange("supportPhone", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* API Config */}
        <div className="settings-section">
          <h3 className="settings-section-title">API Configuration</h3>
          <p className="settings-note">
            Add your API keys here when you're ready to connect real carriers.
            These are saved in your <code>.env</code> file.
          </p>
          <div className="settings-fields">
            <div className="settings-field">
              <label>Backend API URL</label>
              <input
                type="text"
                placeholder="http://localhost:4000/api"
                value={form.apiBaseUrl}
                onChange={(e) => handleChange("apiBaseUrl", e.target.value)}
              />
            </div>
            <div className="settings-field">
              <label>Default Carrier</label>
              <select
                value={form.defaultCarrier}
                onChange={(e) => handleChange("defaultCarrier", e.target.value)}
              >
                <option>ShipEngine</option>
                <option>DHL</option>
                <option>FedEx</option>
              </select>
            </div>
            <SecretField
              label="ShipEngine API Key"
              placeholder="se-xxxxxxxxxxxxxxxx"
              value={form.shipEngineKey}
              show={showKeys.shipengine}
              onToggle={() => toggleKey("shipengine")}
              onChange={(v) => handleChange("shipEngineKey", v)}
            />
            <SecretField
              label="DHL API Key"
              placeholder="Enter DHL API key"
              value={form.dhlKey}
              show={showKeys.dhl}
              onToggle={() => toggleKey("dhl")}
              onChange={(v) => handleChange("dhlKey", v)}
            />
            <SecretField
              label="FedEx API Key"
              placeholder="Enter FedEx API key"
              value={form.fedexKey}
              show={showKeys.fedex}
              onToggle={() => toggleKey("fedex")}
              onChange={(v) => handleChange("fedexKey", v)}
            />
          </div>
        </div>

        <div className="settings-actions">
          {saved && <span className="save-success">✓ Settings saved</span>}
          <button type="submit" className="btn-save">
            <MdSave size={17} /> Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}

function SecretField({ label, placeholder, value, show, onToggle, onChange }) {
  return (
    <div className="settings-field">
      <label>{label}</label>
      <div className="secret-wrap">
        <input
          type={show ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <button type="button" onClick={onToggle} aria-label="Toggle visibility">
          {show ? <MdVisibilityOff size={18} /> : <MdVisibility size={18} />}
        </button>
      </div>
    </div>
  );
}
