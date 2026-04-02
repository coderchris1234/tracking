import {
  FaPhone, FaEnvelope, FaComments, FaMapMarkerAlt, FaArrowRight
} from "react-icons/fa";
import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-header">
          <span className="contact-badge">Get in Touch</span>
          <h2 className="contact-title">We're Here to Help</h2>
          <p className="contact-subtitle">
            Have a question about your shipment? Our support team is available 24/7.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <ContactItem icon={<FaPhone size={18} color="#1a56db" />} label="Phone Support" value="+1 (800) 555-0199" sub="Mon–Sun, 24/7" href="tel:+18005550199" />
            <ContactItem icon={<FaEnvelope size={18} color="#f97316" />} label="Email Support" value="support@swiftship.com" sub="Response within 2 hours" href="mailto:support@swiftship.com" />
            <ContactItem icon={<FaComments size={18} color="#16a34a" />} label="Live Chat" value="Chat with an agent" sub="Average wait: 2 min" href="#" />
            <ContactItem icon={<FaMapMarkerAlt size={18} color="#9333ea" />} label="Headquarters" value="123 Logistics Ave, Suite 400" sub="New York, NY 10001" />
          </div>

          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <h3 className="contact-form-title">Send a Message</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cf-name">Name</label>
                <input id="cf-name" type="text" placeholder="Your name" />
              </div>
              <div className="form-group">
                <label htmlFor="cf-email">Email</label>
                <input id="cf-email" type="email" placeholder="your@email.com" />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="cf-tracking">Tracking ID (optional)</label>
              <input id="cf-tracking" type="text" placeholder="e.g. TRK001234567" />
            </div>
            <div className="form-group">
              <label htmlFor="cf-message">Message</label>
              <textarea id="cf-message" rows="4" placeholder="Describe your issue or question..." />
            </div>
            <button type="submit" className="contact-submit-btn">
              Send Message <FaArrowRight size={13} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ icon, label, value, sub, href }) {
  const content = (
    <>
      <span className="ci-icon">{icon}</span>
      <div>
        <p className="ci-label">{label}</p>
        <p className="ci-value">{value}</p>
        {sub && <p className="ci-sub">{sub}</p>}
      </div>
    </>
  );

  return href ? (
    <a href={href} className="contact-item">
      {content}
    </a>
  ) : (
    <div className="contact-item no-link">
      {content}
    </div>
  );
}
