import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      {/* TOP FOOTER */}
      <div className="footer-main">

        {/* BRAND */}
        <div className="footer-brand">

          <Link to="/" className="footer-logo">

            <div className="footer-logo-icon">
              H
            </div>

            <div>
              <strong>Harbors</strong>
              <span>Abode</span>
            </div>

          </Link>

          <p>
            Helping you discover beautiful spaces that
            feel like home. Find, love, and live in a place
            that's right for you.
          </p>


          <div className="footer-socials">

            <a href="#" aria-label="Facebook">
              f
            </a>

            <a href="#" aria-label="Instagram">
              ◎
            </a>

            <a href="#" aria-label="Twitter">
              𝕏
            </a>

            <a
              href="https://wa.me/2348000000000"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              ☎
            </a>

          </div>

        </div>


        {/* COMPANY */}
        <div className="footer-column">

          <h3>
            Company
          </h3>

          <Link to="/about">
            About Us
          </Link>

          <Link to="/services">
            Services
          </Link>

          <Link to="/blog">
            Our Blog
          </Link>

          <Link to="/contact">
            Contact Us
          </Link>

        </div>


        {/* PROPERTIES */}
        <div className="footer-column">

          <h3>
            Properties
          </h3>

          <Link to="/properties">
            All Properties
          </Link>

          <Link to="/properties">
            For Sale
          </Link>

          <Link to="/properties">
            For Rent
          </Link>

          <Link to="/favorites">
            Favorite Properties
          </Link>

        </div>


        {/* CONTACT */}
        <div className="footer-column footer-contact">

          <h3>
            Contact
          </h3>

          <p>
            📍 Lagos, Nigeria
          </p>

          <a href="mailto:suresalvation01@gmail.com">
            ✉ suresalvation01@gmail.com
          </a>

          <a href="tel:+2348147250714">
            ☎ +234 8147250714
          </a>

          <a
            href="https://wa.me/2348147250714"
            target="_blank"
            rel="noreferrer"
          >
            💬 WhatsApp
          </a>

        </div>

      </div>


      {/* NEWSLETTER */}
      <div className="footer-newsletter">

        <div>

          <h3>
            Stay updated with Harbors Abode
          </h3>

          <p>
            Get new property listings, real estate tips,
            and updates directly in your inbox.
          </p>

        </div>


        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you for subscribing!");
          }}
        >

          <input
            type="email"
            placeholder="Your email address"
            required
          />

          <button type="submit">
            Subscribe
          </button>

        </form>

      </div>


      {/* BOTTOM */}
      <div className="footer-bottom">

        <p>
          © 2026 Harbors Abode. All rights reserved.
        </p>

        <div>

          <a href="#">
            Privacy Policy
          </a>

          <a href="#">
            Terms & Conditions
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;