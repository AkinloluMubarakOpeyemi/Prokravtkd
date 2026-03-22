import React from "react";
import { motion } from "framer-motion";
import Container from "../ui/Container";
import { NAV_LINKS } from "../../utils/constants";
import "./Footer.css";

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2.2A2.8 2.8 0 0 0 4.2 7v10A2.8 2.8 0 0 0 7 19.8h10a2.8 2.8 0 0 0 2.8-2.8V7A2.8 2.8 0 0 0 17 4.2Zm5 2.5A5.3 5.3 0 1 1 6.7 12 5.3 5.3 0 0 1 12 6.7Zm0 2.2A3.1 3.1 0 1 0 15.1 12 3.1 3.1 0 0 0 12 8.9Zm5.6-3.5a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25Z" fill="currentColor"/>
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M13.4 21v-8h2.7l.4-3.2h-3.1V7.7c0-.93.26-1.56 1.6-1.56H16.5V3.2a18.8 18.8 0 0 0-2.35-.12c-2.33 0-3.92 1.42-3.92 4.03v2.65H7.7V13h2.58v8Z" fill="currentColor"/>
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21.6 7.2a2.9 2.9 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.9 2.9 0 0 0-2 2A30.4 30.4 0 0 0 2 12a30.4 30.4 0 0 0 .4 4.8 2.9 2.9 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.9 2.9 0 0 0 2-2A30.4 30.4 0 0 0 22 12a30.4 30.4 0 0 0-.4-4.8ZM9.7 15.2V8.8l5.5 3.2Z" fill="currentColor"/>
  </svg>
);

const Footer = () => {
  const socialLinks = [
    { name: "Instagram", icon: <InstagramIcon />, href: "#" },
    { name: "Facebook", icon: <FacebookIcon />, href: "#" },
    { name: "YouTube", icon: <YouTubeIcon />, href: "#" },
  ];

  return (
    <footer className="footer">
      <Container>
        <div className="footer-grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="footer-column footer-info"
          >
            <img src="/images/prokrav-logo.png" alt="Prokrav Taekwondo Academy" className="footer-logo-image" />
            <p className="footer-description">
              Structured Taekwondo training for children, teens, and adults who want confidence,
              discipline, and real progress.
            </p>
            <div className="social-links">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="social-link__icon">{social.icon}</span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="footer-column footer-links"
          >
            <h4 className="footer-heading">Navigate</h4>
            <ul className="footer-list">
              {NAV_LINKS.slice(0, 6).map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="footer-column footer-contact"
          >
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-list">
              <li className="contact-item">123 Martial Arts Boulevard</li>
              <li className="contact-item">Lagos, Nigeria</li>
              <li className="contact-item">+234 800 000 0000</li>
              <li className="contact-item">hello@prokravtaekwondo.com</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="footer-column footer-hours"
          >
            <h4 className="footer-heading">Class Hours</h4>
            <ul className="footer-list">
              <li className="hours-item">Mon to Fri: 9:00am to 9:00pm</li>
              <li className="hours-item">Saturday: 9:00am to 5:00pm</li>
              <li className="hours-item">Sunday: Private sessions only</li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="footer-bottom"
        >
          <p>&copy; {new Date().getFullYear()} Prokrav Taekwondo Academy. All rights reserved.</p>
          <span>Built for growth, respect, consistency, and student recognition.</span>
        </motion.div>
      </Container>
    </footer>
  );
};

export default Footer;
