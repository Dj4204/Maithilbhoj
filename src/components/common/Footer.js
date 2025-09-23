import React from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left side */}
        <div className="footer-logo">
          <h2>Bhoj Wala</h2>
          <p>हर आयोजन का एकमात्र समाधान</p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>📍 Manpanur, Benipatti, Madhubani, Bihar 847230</p>
          <p>
            📧{" "}
            <a href="mailto:bhojwalla@gmail.com">bhojwalla@gmail.com</a>
          </p>

          {/* Social Icons */}
          <div className="footer-social">
            <a
              href="https://wa.me/918873982856"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon whatsapp"
            >
              <FaWhatsapp />
            </a>
            <a
              href="https://www.instagram.com/bhojwalla/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} BhojWala | All Rights Reserved</p>
      </div>
    </footer>
  );
}
