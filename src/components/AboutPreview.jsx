import { Link } from "react-router-dom";

function AboutPreview() {
  return (
    <section className="about-preview">

      <div className="about-image">
        <img
          src="/src/assets/hero.png"
          alt="Harbors Abode property"
        />

        <div className="experience-card">
          <strong>10+</strong>
          <span>Years of Excellence</span>
        </div>
      </div>

      <div className="about-content">

        <span>ABOUT HARBORS ABODE</span>

        <h2>
          We don't just find houses.
          <br />
          We help you find home.
        </h2>

        <p>
          At Harbors Abode, we believe that finding a home should
          be an exciting and memorable experience. We connect people
          with carefully selected properties that fit their lifestyle,
          aspirations, and budget.
        </p>

        <p>
          From your first search to the moment you receive your keys,
          our team is here to make your property journey simple,
          transparent, and stress-free.
        </p>

        <div className="about-stats">

          <div>
            <strong>1,250+</strong>
            <span>Properties</span>
          </div>

          <div>
            <strong>980+</strong>
            <span>Happy Clients</span>
          </div>

          <div>
            <strong>15+</strong>
            <span>Cities</span>
          </div>

        </div>

        <Link to="/about" className="about-button">
          Learn More About Us →
        </Link>

      </div>

    </section>
  );
}

export default AboutPreview;