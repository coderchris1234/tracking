import { FaTruck } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <FaTruck size={20} color="#f97316" />
            <span>SwiftShip</span>
          </div>
          <p>Reliable shipping solutions for individuals and businesses worldwide.</p>
        </div>
        <div className="footer-links">
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#home">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4>Support</h4>
            <ul>
              <li><a href="#track">Track Package</a></li>
              <li><a href="#contact">Help Center</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><a href="#home">Privacy Policy</a></li>
              <li><a href="#home">Terms of Service</a></li>
              <li><a href="#home">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 SwiftShip. All rights reserved.</p>
      </div>
    </footer>
  );
}
