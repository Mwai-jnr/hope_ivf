import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { Moon, Sun, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation, Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Scroll shrink effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Doctors", path: "/doctors" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <motion.nav
      animate={{
        padding: scrolled ? "10px 0" : "18px 0",
        background: scrolled
          ? "rgba(20, 20, 20, 0.75)"
          : "rgba(0, 0, 0, 0.4)",
      }}
      transition={{ duration: 0.3 }}
      style={{
        position: "fixed",
        width: "100%",
        top: 0,
        zIndex: 1000,
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          padding: "0 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Logo */}
        <img
          src={logo}
          alt="Hope IVF"
          style={{
            height: scrolled ? "40px" : "50px",
            transition: "0.3s",
          }}
        />

        {/* Desktop Nav */}
        <div className="desktop-nav">
          {navLinks.map((link) => {
            const active = location.pathname === link.path;

            return (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  position: "relative",
                  color: active ? "#00e6c3" : "white",
                  textDecoration: "none",
                  fontWeight: 500,
                  padding: "6px 10px",
                }}
              >
                <motion.span
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {link.name}
                </motion.span>

                {/* Active underline animation */}
                {active && (
                  <motion.div
                    layoutId="activeTab"
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: "2px",
                      background: "#00e6c3",
                    }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: "50px",
              padding: "8px",
              cursor: "pointer",
              color: "white",
              backdropFilter: "blur(10px)",
            }}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* CTA */}
          <button
            style={{
              background: "#00e6c3",
              border: "none",
              padding: "10px 16px",
              borderRadius: "30px",
              color: "#000",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Book Appointment
          </button>

          {/* Hamburger */}
          <button
            className="hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              background: "transparent",
              border: "none",
              color: "white",
              cursor: "pointer",
            }}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          style={{
            overflow: "hidden",
            background: "rgba(0,0,0,0.9)",
            backdropFilter: "blur(12px)",
            padding: "20px",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              style={{
                display: "block",
                padding: "12px 0",
                color:
                  location.pathname === link.path ? "#00e6c3" : "white",
                textDecoration: "none",
              }}
            >
              {link.name}
            </Link>
          ))}
        </motion.div>
      )}

      {/* Responsive styles */}
      <style>
        {`
          .desktop-nav {
            display: flex;
            gap: 25px;
            align-items: center;
          }

          .hamburger {
            display: none;
          }

          @media (max-width: 768px) {
            .desktop-nav {
              display: none;
            }

            .hamburger {
              display: block;
            }
          }
        `}
      </style>
    </motion.nav>
  );
}