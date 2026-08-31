import { Link } from "react-router-dom";
import "./Services.css";

function Services() {
  return (
    <main className="services-page">

      {/* HERO */}
      <section className="services-hero">

        <div className="services-hero-content">

          <span>WHAT WE OFFER</span>

          <h1>
            Real estate services
            <br />
            made simple.
          </h1>

          <p>
            From finding your dream home to making a smart
            property investment, we're here to help.
          </p>

        </div>

      </section>


      {/* SERVICES */}
      <section className="services-section">

        <div className="services-heading">

          <span>OUR SERVICES</span>

          <h2>
            Everything you need
            <br />
            for your property journey.
          </h2>

          <p>
            Whether you're buying, renting, selling, or investing,
            Harbors Abode provides the support you need at every step.
          </p>

        </div>


        <div className="services-grid">

          {/* SERVICE 1 */}
          <div className="service-card">

            <div className="service-icon">
              🔍
            </div>

            <span>01</span>

            <h3>
              Property Search
            </h3>

            <p>
              Explore a wide selection of properties and find
              spaces that match your lifestyle, location, and budget.
            </p>

            <Link to="/properties">
              Explore Properties →
            </Link>

          </div>


          {/* SERVICE 2 */}
          <div className="service-card">

            <div className="service-icon">
              🏠
            </div>

            <span>02</span>

            <h3>
              Property Buying
            </h3>

            <p>
              We help you discover suitable properties and guide
              you through the buying process with confidence.
            </p>

            <Link to="/contact">
              Get Started →
            </Link>

          </div>


          {/* SERVICE 3 */}
          <div className="service-card">

            <div className="service-icon">
              🔑
            </div>

            <span>03</span>

            <h3>
              Property Rentals
            </h3>

            <p>
              Find comfortable rental properties that suit your
              needs, preferences, and budget.
            </p>

            <Link to="/properties">
              Find a Rental →
            </Link>

          </div>


          {/* SERVICE 4 */}
          <div className="service-card">

            <div className="service-icon">
              💰
            </div>

            <span>04</span>

            <h3>
              Property Investment
            </h3>

            <p>
              Discover investment opportunities and properties
              with potential for long-term value.
            </p>

            <Link to="/contact">
              Talk to Us →
            </Link>

          </div>


          {/* SERVICE 5 */}
          <div className="service-card">

            <div className="service-icon">
              📈
            </div>

            <span>05</span>

            <h3>
              Property Valuation
            </h3>

            <p>
              Get useful insights into property value to help
              you make informed buying or selling decisions.
            </p>

            <Link to="/contact">
              Request Valuation →
            </Link>

          </div>


          {/* SERVICE 6 */}
          <div className="service-card">

            <div className="service-icon">
              🤝
            </div>

            <span>06</span>

            <h3>
              Expert Consultation
            </h3>

            <p>
              Speak with our team and get personalized guidance
              throughout your real estate journey.
            </p>

            <Link to="/contact">
              Contact Our Team →
            </Link>

          </div>

        </div>

      </section>


      {/* HOW IT WORKS */}
      <section className="how-services-work">

        <div className="how-services-heading">

          <span>HOW IT WORKS</span>

          <h2>
            Finding your home
            <br />
            doesn't have to be complicated.
          </h2>

        </div>


        <div className="service-steps">

          <div className="service-step">

            <div className="step-number">
              01
            </div>

            <h3>
              Search & Explore
            </h3>

            <p>
              Browse our properties and use filters to
              find homes that match what you're looking for.
            </p>

          </div>


          <div className="service-step">

            <div className="step-number">
              02
            </div>

            <h3>
              Choose Your Property
            </h3>

            <p>
              Compare your favorite properties, review their
              details, and choose the one that's right for you.
            </p>

          </div>


          <div className="service-step">

            <div className="step-number">
              03
            </div>

            <h3>
              Connect With Us
            </h3>

            <p>
              Contact our team to ask questions, schedule
              a viewing, or discuss your property needs.
            </p>

          </div>


          <div className="service-step">

            <div className="step-number">
              04
            </div>

            <h3>
              Move In & Enjoy
            </h3>

            <p>
              Complete your property process and move into
              a space that feels like home.
            </p>

          </div>

        </div>

      </section>


      {/* WHY CHOOSE US */}
      <section className="services-benefits">

        <div className="benefits-image">

          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80"
            alt="Luxury interior"
          />

        </div>


        <div className="benefits-content">

          <span>WHY CHOOSE US</span>

          <h2>
            Your comfort is
            <br />
            our priority.
          </h2>

          <p>
            We combine carefully selected properties with
            helpful service to make your real estate journey
            easier.
          </p>


          <div className="benefit-list">

            <div>
              <strong>✓</strong>

              <div>
                <h3>Verified Properties</h3>

                <p>
                  Carefully selected property listings.
                </p>
              </div>
            </div>


            <div>
              <strong>✓</strong>

              <div>
                <h3>Transparent Process</h3>

                <p>
                  Clear information without unnecessary complexity.
                </p>
              </div>
            </div>


            <div>
              <strong>✓</strong>

              <div>
                <h3>Dedicated Support</h3>

                <p>
                  We're here whenever you need assistance.
                </p>
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="services-cta">

        <h2>
          Let's find the right property for you.
        </h2>

        <p>
          Start exploring our property collection today.
        </p>

        <Link to="/properties">
          Explore Properties →
        </Link>

      </section>

    </main>
  );
}

export default Services;