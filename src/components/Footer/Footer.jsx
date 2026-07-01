import "./Footer.css";

import {
  FaBolt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-grid">

        {/* Company */}

        <div className="footer-column">

          <div className="footer-logo">
            <FaBolt />
            <span>ElectroFix</span>
          </div>

          <p>
            We connect customers with trusted appliance repair
            technicians for fast, affordable and reliable services.
          </p>

          <div className="social-icons">

            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>

          </div>

        </div>

        {/* Quick Links */}

        <div className="footer-column">

          <h3>Quick Links</h3>

          <a href="#">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>

        </div>

        {/* Services */}

        <div className="footer-column">

          <h3>Services</h3>

          <a href="#">AC Repair</a>
          <a href="#">Refrigerator</a>
          <a href="#">Washing Machine</a>
          <a href="#">Television</a>

        </div>

        {/* Contact */}

        <div className="footer-column">

          <h3>Contact</h3>

          <div className="contact-item">
            <FaMapMarkerAlt />
            <span>Ahmedabad, Gujarat</span>
          </div>

          <div className="contact-item">
            <FaPhoneAlt />
            <span>+91 98765 43210</span>
          </div>

          <div className="contact-item">
            <FaEnvelope />
            <span>support@electrofix.com</span>
          </div>

        </div>

      </div>

      <div className="footer-bottom">
        © 2026 ElectroFix. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;