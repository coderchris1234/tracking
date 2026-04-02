import { useState } from "react";
import { MdSearch, MdEmail, MdPhone, MdLocalShipping } from "react-icons/md";
import "./CustomersPage.css";

const MOCK_CUSTOMERS = [
  { id: 1, name: "James Okafor",   email: "james@example.com",  phone: "+234 801 234 5678", shipments: 12, lastShipment: "Mar 31, 2026", country: "Nigeria" },
  { id: 2, name: "Amina Diallo",   email: "amina@example.com",  phone: "+254 712 345 678",  shipments: 7,  lastShipment: "Mar 30, 2026", country: "Kenya" },
  { id: 3, name: "Chidi Nwosu",    email: "chidi@example.com",  phone: "+234 802 345 6789", shipments: 5,  lastShipment: "Mar 31, 2026", country: "Nigeria" },
  { id: 4, name: "Fatima Al-Amin", email: "fatima@example.com", phone: "+971 50 123 4567",  shipments: 9,  lastShipment: "Mar 29, 2026", country: "UAE" },
  { id: 5, name: "Kwame Mensah",   email: "kwame@example.com",  phone: "+233 24 567 8901",  shipments: 3,  lastShipment: "Mar 28, 2026", country: "Ghana" },
  { id: 6, name: "Ngozi Adeyemi",  email: "ngozi@example.com",  phone: "+234 803 456 7890", shipments: 15, lastShipment: "Mar 27, 2026", country: "Nigeria" },
];

const AVATAR_COLORS = ["#1a56db", "#f97316", "#16a34a", "#9333ea", "#0891b2", "#dc2626"];

export default function CustomersPage() {
  const [search, setSearch] = useState("");

  const filtered = MOCK_CUSTOMERS.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="customers-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Customers</h1>
          <p className="page-subtitle">{filtered.length} registered customers</p>
        </div>
      </div>

      <div className="toolbar-search">
        <MdSearch size={17} color="#9ca3af" />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="customers-grid">
        {filtered.map((c, i) => (
          <div className="customer-card" key={c.id}>
            <div className="customer-avatar" style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }}>
              {c.name[0]}
            </div>
            <div className="customer-info">
              <p className="customer-name">{c.name}</p>
              <p className="customer-country">{c.country}</p>
            </div>
            <div className="customer-meta">
              <span><MdEmail size={13} /> {c.email}</span>
              <span><MdPhone size={13} /> {c.phone}</span>
            </div>
            <div className="customer-stats">
              <div className="customer-stat">
                <MdLocalShipping size={15} color="#1a56db" />
                <span>{c.shipments} shipments</span>
              </div>
              <div className="customer-stat-date">Last: {c.lastShipment}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
