
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

import logo from "../assets/logo.png";

const links = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Our Process", path: "/project-flow" },
  { name: "Contact", path: "/contact" },
];

const servicePaths = [
  "/architectural-presentation",
  "/rendering",
  "/models",
  "/interior-design",
];

export default function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }

    if (path === "/services") {
      return (
        location.pathname === "/services" ||
        servicePaths.some(
          (servicePath) =>
            location.pathname === servicePath ||
            location.pathname.startsWith(`${servicePath}/`)
        )
      );
    }

    return (
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
    );
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">

        {/* BRAND LOGO */}

        <Link
          to="/"
          className="brand"
          onClick={() => setOpen(false)}
        >
          <img src={logo} alt="Vertex 360 logo" />

          <span>
            <span className="brand-name">
              VERTEX 360
            </span>

            <span className="brand-sub">
              Architectural Visualization
            </span>
          </span>
        </Link>


        {/* DESKTOP NAVIGATION */}

        <nav
          className="nav-links"
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${
                isActive(link.path) ? "active" : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>


        {/* START PROJECT BUTTON */}

        <Link
          to="/contact"
          className="nav-cta"
        >
          START A PROJECT
          <ArrowUpRight size={14} />
        </Link>


        {/* MOBILE MENU BUTTON */}

        <button
          className="menu-toggle"
          aria-label={
            open ? "Close navigation" : "Open navigation"
          }
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>

      </div>


      {/* MOBILE NAVIGATION */}

      {open && (
        <nav
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={
                isActive(link.path) ? "active" : ""
              }
              onClick={() => setOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/contact"
            className="mobile-nav-cta"
            onClick={() => setOpen(false)}
          >
            START A PROJECT
            <ArrowUpRight size={15} />
          </Link>
        </nav>
      )}
    </header>
  );
}
