import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../ui/Button";
import { NAV_LINKS } from "../../utils/constants";
import "./Navbar.css";

const PRIMARY_NAV_LINKS = NAV_LINKS.filter((link) =>
  ["About", "Programs", "Journey", "Gallery", "Contact"].includes(link.label),
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="navbar-container">
          <a href="#top" className="navbar-logo">
            <img
              src="/images/prokrav-logo.png"
              alt="Prokrav Taekwondo Academy"
              className="navbar-logo__image"
            />
            <div className="navbar-logo__copy">
              <strong>Prokrav Taekwondo Academy</strong>
              <span>Discipline through training</span>
            </div>
          </a>

          <div className="nav-menu-desktop">
            <div className="nav-menu-desktop__links">
              {PRIMARY_NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`nav-link ${isScrolled ? "text-dark" : "text-light"}`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="nav-menu-desktop__actions">
              <a
                href="/login"
                className={`nav-link nav-link--portal ${isScrolled ? "text-dark" : "text-light"}`}
              >
                Portal
              </a>
              <Button variant="primary" size="sm" href="#contact">
                Book Trial
              </Button>
            </div>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <div className={`menu-line ${isScrolled ? "bg-dark" : "bg-light"} ${isMobileMenuOpen ? "rotate-45" : ""}`} />
            <div className={`menu-line ${isScrolled ? "bg-dark" : "bg-light"} ${isMobileMenuOpen ? "opacity-0" : ""}`} />
            <div className={`menu-line ${isScrolled ? "bg-dark" : "bg-light"} ${isMobileMenuOpen ? "-rotate-45" : ""}`} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mobile-menu-backdrop" onClick={() => setIsMobileMenuOpen(false)} />
            <motion.div
              className="mobile-menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
            >
              <div className="mobile-menu-content">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="mobile-nav-link"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mobile-menu__actions">
                  <Button variant="primary" size="sm" href="#contact" className="mobile-menu-button">
                    Book Trial
                  </Button>
                  <Button variant="secondary" size="sm" href="/login" className="mobile-menu-button">
                    Open Portal
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
