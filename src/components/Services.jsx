import {
  FaHome, FaGlobe, FaBolt, FaShieldAlt, FaArrowRight
} from "react-icons/fa";
import "./Services.css";

const services = [
  {
    icon: <FaHome size={22} color="#1a56db" />,
    iconBg: "#eff6ff",
    title: "Domestic Shipping",
    desc: "Fast and reliable delivery across all 50 states. Door-to-door service with real-time tracking.",
    tag: "2–5 Days",
  },
  {
    icon: <FaGlobe size={22} color="#f97316" />,
    iconBg: "#fff7ed",
    title: "International Delivery",
    desc: "Ship to over 180 countries with customs handling, insurance, and end-to-end visibility.",
    tag: "5–14 Days",
  },
  {
    icon: <FaBolt size={22} color="#16a34a" />,
    iconBg: "#f0fdf4",
    title: "Express Delivery",
    desc: "Same-day and next-day delivery options for urgent shipments. Priority handling guaranteed.",
    tag: "Same Day / Next Day",
  },
  {
    icon: <FaShieldAlt size={22} color="#9333ea" />,
    iconBg: "#fdf4ff",
    title: "Secure Freight",
    desc: "Heavy and high-value cargo shipping with full insurance coverage and tamper-proof sealing.",
    tag: "Custom Timeline",
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="services-inner">
        <div className="services-header">
          <span className="services-badge">Our Services</span>
          <h2 className="services-title">Shipping Solutions for Every Need</h2>
          <p className="services-subtitle">
            From local deliveries to global freight, we've got the right solution for your shipment.
          </p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-card" key={i}>
              <div className="service-icon-wrap" style={{ background: s.iconBg }}>
                {s.icon}
              </div>
              <div className="service-tag">{s.tag}</div>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
              <a href="#contact" className="service-link">
                Learn more <FaArrowRight size={12} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
