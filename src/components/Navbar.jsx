import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">

      {/* LOGO */}
      <Link to="/" className="logo" onClick={closeMenu}>
        <div className="logo-icon">
          H
        </div>

        <div className="logo-text">
          <strong>Harbors</strong>
          <span>Abode</span>
        </div>
      </Link>


      {/* NAVIGATION */}
      <nav className={menuOpen ? "nav-menu open" : "nav-menu"}>

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
          onClick={closeMenu}
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
          onClick={closeMenu}
        >
          About
        </NavLink>

        <NavLink
          to="/services"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
          onClick={closeMenu}
        >
          Services
        </NavLink>

        <NavLink
          to="/favorites"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
          onClick={closeMenu}
        >
          Favorite
        </NavLink>

        <NavLink
          to="/blog"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
          onClick={closeMenu}
        >
          Blog
        </NavLink>

      </nav>


      {/* RIGHT SIDE */}
      <div className="navbar-actions">

        <Link
          to="/contact"
          className="connect-btn"
          onClick={closeMenu}
        >
          Connect With Us
        </Link>

        <Link
          to="/properties"
          className="get-started-btn"
          onClick={closeMenu}
        >
          Get Started →
        </Link>

      </div>


      {/* MOBILE BUTTON */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

    </header>
  );
}

export default Navbar;