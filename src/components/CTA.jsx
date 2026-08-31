import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="cta-section">

      <div className="cta-content">

        <span>YOUR NEXT CHAPTER STARTS HERE</span>

        <h2>
          Ready to find a place
          <br />
          you'll love?
        </h2>

        <p>
          Explore our handpicked properties and take the first
          step toward finding a space that truly feels like home.
        </p>

        <div className="cta-buttons">

          <Link to="/properties" className="cta-primary">
            Explore Properties →
          </Link>

          <Link to="/contact" className="cta-secondary">
            Connect With Us
          </Link>

        </div>

      </div>

    </section>
  );
}

export default CTA;