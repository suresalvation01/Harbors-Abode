import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-content">

          <span>ABOUT HARBORS ABODE</span>

          <h1>
            Helping you find
            <br />
            a place to call home.
          </h1>

          <p>
            We make finding the right property simple,
            comfortable, and stress-free.
          </p>

        </div>
      </section>


      {/* INTRODUCTION */}
      <section className="about-intro">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
            alt="Beautiful modern home"
          />
        </div>


        <div className="about-text">

          <span>WHO WE ARE</span>

          <h2>
            More than properties.
            <br />
            We create possibilities.
          </h2>

          <p>
            At Harbors Abode, we believe that finding a home
            should be an exciting experience, not a stressful one.
          </p>

          <p>
            Our platform connects people with carefully selected
            properties that match their lifestyle, preferences,
            and budget.
          </p>

          <p>
            Whether you are looking to buy, rent, or invest,
            our goal is to help you make confident property
            decisions.
          </p>

          <Link to="/properties">
            Explore Our Properties →
          </Link>

        </div>

      </section>


      {/* STATS */}
      <section className="about-stats">

        <div>
          <h2>1,250+</h2>
          <p>Properties Listed</p>
        </div>

        <div>
          <h2>980+</h2>
          <p>Happy Clients</p>
        </div>

        <div>
          <h2>15+</h2>
          <p>Cities Covered</p>
        </div>

        <div>
          <h2>8+</h2>
          <p>Years Experience</p>
        </div>

      </section>


      {/* MISSION & VISION */}
      <section className="mission-section">

        <div className="mission-card">

          <div className="mission-icon">
            ✦
          </div>

          <span>OUR MISSION</span>

          <h2>
            Making property search easier.
          </h2>

          <p>
            We simplify the property search process by bringing
            trusted listings, useful information, and professional
            support together in one place.
          </p>

        </div>


        <div className="mission-card dark-card">

          <div className="mission-icon">
            ◇
          </div>

          <span>OUR VISION</span>

          <h2>
            Better spaces. Better living.
          </h2>

          <p>
            We envision a future where everyone can find a
            comfortable space that truly feels like home.
          </p>

        </div>

      </section>


      {/* WHY US */}
      <section className="about-values">

        <div className="about-values-heading">

          <span>WHY HARBORS ABODE</span>

          <h2>
            Property search made
            <br />
            simple and secure.
          </h2>

        </div>


        <div className="values-grid">

          <div className="value-card">
            <div>✓</div>

            <h3>
              Verified Properties
            </h3>

            <p>
              We carefully select property listings to give
              you better options and peace of mind.
            </p>
          </div>


          <div className="value-card">
            <div>◆</div>

            <h3>
              Safe & Secure
            </h3>

            <p>
              Your property search experience is designed
              with trust and security in mind.
            </p>
          </div>


          <div className="value-card">
            <div>◷</div>

            <h3>
              24/7 Support
            </h3>

            <p>
              Our team is available to help answer your
              questions throughout your property journey.
            </p>
          </div>


          <div className="value-card">
            <div>₦</div>

            <h3>
              Best Price
            </h3>

            <p>
              We help you discover properties that offer
              great value for your investment.
            </p>
          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="about-cta">

        <h2>
          Ready to find your next home?
        </h2>

        <p>
          Explore our properties and discover a space
          that feels right for you.
        </p>

        <Link to="/properties">
          Start Exploring →
        </Link>

      </section>

    </main>
  );
}

export default About;