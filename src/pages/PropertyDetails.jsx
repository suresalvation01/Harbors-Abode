import { Link, useParams } from "react-router-dom";
import properties from "../data/properties";
import "./PropertyDetails.css";

function PropertyDetails() {
  const { id } = useParams();

  const property = properties.find(
    (item) => String(item.id) === String(id)
  );

  if (!property) {
    return (
      <main className="property-not-found">
        <h1>Property Not Found</h1>

        <p>
          Sorry, we couldn't find the property you're looking for.
        </p>

        <Link to="/properties">
          Back to Properties →
        </Link>
      </main>
    );
  }

  return (
    <main className="property-details-page">

      {/* PROPERTY IMAGE */}

      <section className="details-hero">

        <img
          src={property.image}
          alt={property.name}
        />

        <div className="details-overlay">

          <span>
            {property.status || "Featured"}
          </span>

          <h1>
            {property.name}
          </h1>

          <p>
            📍 {property.location}
          </p>

        </div>

      </section>


      {/* MAIN CONTENT */}

      <section className="details-content">

        <div className="details-main">

          <div className="details-title">

            <div>
              <span>
                {property.type || "PROPERTY"}
              </span>

              <h2>
                {property.name}
              </h2>

              <p>
                📍 {property.location}
              </p>
            </div>

            <div className="details-price">
              <small>Price</small>

              <strong>
                {property.price}
              </strong>
            </div>

          </div>


          {/* FEATURES */}

          <div className="details-features">

            <div>
              <span>🛏</span>

              <div>
                <small>Bedrooms</small>
                <strong>
                  {property.beds}
                </strong>
              </div>
            </div>


            <div>
              <span>🛁</span>

              <div>
                <small>Bathrooms</small>
                <strong>
                  {property.baths}
                </strong>
              </div>
            </div>


            <div>
              <span>📐</span>

              <div>
                <small>Area</small>
                <strong>
                  {property.area} sq ft
                </strong>
              </div>
            </div>


            <div>
              <span>🏠</span>

              <div>
                <small>Property Type</small>
                <strong>
                  {property.type || "Home"}
                </strong>
              </div>
            </div>

          </div>


          {/* DESCRIPTION */}

          <div className="details-description">

            <span>ABOUT THIS PROPERTY</span>

            <h2>
              A space designed for living.
            </h2>

            <p>
              Welcome to {property.name}, a beautiful property
              located in {property.location}. This home offers
              comfort, style, and practical living spaces designed
              for modern life.
            </p>

            <p>
              With {property.beds} bedrooms, {property.baths}
              bathrooms, and approximately {property.area} square
              feet of space, this property offers plenty of room
              for relaxation and everyday living.
            </p>

          </div>


          {/* PROPERTY FEATURES */}

          <div className="property-highlights">

            <span>PROPERTY HIGHLIGHTS</span>

            <div className="highlights-grid">

              <div>
                ✓ Spacious rooms
              </div>

              <div>
                ✓ Modern interior
              </div>

              <div>
                ✓ Great location
              </div>

              <div>
                ✓ Secure environment
              </div>

              <div>
                ✓ Quality finishing
              </div>

              <div>
                ✓ Comfortable living
              </div>

            </div>

          </div>

        </div>


        {/* SIDEBAR */}

        <aside className="details-sidebar">

          <div className="contact-property-card">

            <span>
              INTERESTED IN THIS PROPERTY?
            </span>

            <h3>
              Make this space yours.
            </h3>

            <p>
              Contact our team to schedule a viewing
              or ask questions about this property.
            </p>


            <a
              href="https://wa.me/2348000000000"
              target="_blank"
              rel="noreferrer"
              className="whatsapp-btn"
            >
              Chat on WhatsApp
            </a>


            <a
              href="mailto:hello@harborsabode.com"
              className="email-btn"
            >
              Send an Email
            </a>

          </div>


          <div className="back-properties">

            <Link to="/properties">
              ← Back to All Properties
            </Link>

          </div>

        </aside>

      </section>


      {/* CTA */}

      <section className="details-cta">

        <h2>
          Found a property you love?
        </h2>

        <p>
          Let us help you take the next step.
        </p>

        <Link to="/contact">
          Contact Our Team →
        </Link>

      </section>

    </main>
  );
}

export default PropertyDetails;