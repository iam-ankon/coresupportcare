import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, Instagram, Facebook, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="cdc-footer">
      <div className="cdc-shell-wide">
        <div className="cdc-footer-top">
          <div className="cdc-footer-brand">
            <span className="cdc-footer-logo-badge">
              <img src="/brand/logo-icon.png" alt="Core Support Care" className="cdc-footer-logo" />
            </span>
            <div style={{ marginTop: "1rem", fontFamily: "'Baloo 2', sans-serif", fontSize: "1.4rem", fontWeight: 700, color: "var(--white)" }}>
              Core Support Care
            </div>
            <p>We're passionate about creating opportunities for people with disability to live the life they love.</p>
          </div>
          <div>
            <h4>Types of Care</h4>
            <ul>
              <li><Link to="/other-services">Support Coordination</Link></li>
              <li><Link to="/group-home-sil">Group Homes (SIL)</Link></li>
              <li><Link to="/respite">Respite (STA)</Link></li>
              <li><Link to="/other-services">Core Social Club</Link></li>
              <li><Link to="/other-services">Homecare</Link></li>
            </ul>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/about-us">About Us</Link></li>
              <li><Link to="/day-programs">Day Programs</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div className="cdc-footer-contact">
            <h4>Contact Us</h4>
            <div className="cdc-footer-contact-row"><Phone size={16} color="var(--pink)" /> 1800 956 474</div>
            <div className="cdc-footer-contact-row"><Mail size={16} color="var(--pink)" /> info@coresupportcare.com.au</div>
            <Link to="/contact" className="cdc-btn cdc-btn-white" style={{ alignSelf: "flex-start" }}>Get In Touch</Link>
          </div>
        </div>

        <hr className="cdc-footer-divider" />

        <div className="cdc-footer-bottom">
          <span>© {new Date().getFullYear()} Core Support Care Pty Ltd. ABN 45 123 456 789.</span>
          <div className="cdc-social">
            <a href="https://www.instagram.com/core_support_care/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={13} /></a>
            <a href="https://www.facebook.com/coresupportcare" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={13} /></a>
            <a href="#" aria-label="YouTube"><Youtube size={13} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
