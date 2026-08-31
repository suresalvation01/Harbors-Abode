import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Home.css";
import properties from "../data/properties";
import PropertyCard from "../components/PropertyCard";

function Home() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const [favorites, setFavorites] = useState(() => {
  const savedFavorites = localStorage.getItem("harborsFavorites");

  return savedFavorites
    ? JSON.parse(savedFavorites)
    : [];
});

  useEffect(() => {
    localStorage.setItem(
      "harborsFavorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const handleFavorite = (id) => {
  setFavorites((currentFavorites) => {
    let updatedFavorites;

    if (currentFavorites.includes(id)) {
      updatedFavorites = currentFavorites.filter(
        (favoriteId) => favoriteId !== id
      );
    } else {
      updatedFavorites = [...currentFavorites, id];
    }

    localStorage.setItem(
      "harborsFavorites",
      JSON.stringify(updatedFavorites)
    );

    return updatedFavorites;
  });
};

  const handleSearch = () => {
    navigate(
      `/properties?search=${encodeURIComponent(search)}`
    );
  };

  return (
    <main>

      {/* HERO SECTION */}
      <section className="hero">

        <div className="hero-content">

          <span className="hero-tag">
            🏠 Find. Love. Live.
          </span>

          <h1>
            Discover spaces
            <br />
            that feel like <span>home.</span>
          </h1>

          <p>
            Find beautiful properties that match your
            lifestyle, budget, and dreams. Your perfect
            home is waiting for you.
          </p>

          <button
            className="hero-btn"
            onClick={() => navigate("/properties")}
          >
            Explore Properties →
          </button>

        </div>

        {/* SEARCH */}
        <div className="property-search">

          <div className="search-tabs">

            <button className="active">
              Rent
            </button>

            <button>
              Buy
            </button>

            <button>
              Sell
            </button>

          </div>

          <div className="search-input">

            <span>🔍</span>

            <input
              type="text"
              placeholder="Search by location, property name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
            />

          </div>

          <div className="search-filters">

            <select>
              <option>Location</option>
              <option>Miami</option>
              <option>Chicago</option>
              <option>Austin</option>
              <option>Lagos</option>
            </select>

            <select>
              <option>Property Type</option>
              <option>Villa</option>
              <option>Apartment</option>
              <option>House</option>
            </select>

            <select>
              <option>Price Range</option>
              <option>$500,000</option>
              <option>$1,000,000</option>
              <option>$2,000,000+</option>
            </select>

            <select>
              <option>Bedrooms</option>
              <option>2 Bedrooms</option>
              <option>3 Bedrooms</option>
              <option>4 Bedrooms</option>
              <option>5+ Bedrooms</option>
            </select>

            <button
              className="search-btn"
              onClick={handleSearch}
            >
              Search
            </button>

          </div>

        </div>

        {/* STATS */}
        <div className="hero-stats">

          <div>
            <h3>1,250+</h3>
            <p>Properties</p>
          </div>

          <div>
            <h3>980+</h3>
            <p>Happy Clients</p>
          </div>

          <div>
            <h3>15+</h3>
            <p>Cities</p>
          </div>

        </div>

      </section>


      {/* FEATURED PROPERTIES */}
      <section className="featured-section">

        <div className="section-heading">

          <div>

            <span>
              OUR PROPERTIES
            </span>

            <h2>
              Find a place you'll love
              to call home.
            </h2>

            <p>
              Explore our carefully selected properties
              and discover spaces designed around the
              way you want to live.
            </p>

          </div>

          <button
            className="view-all-btn"
            onClick={() => navigate("/properties")}
          >
            View All Properties →
          </button>

        </div>


        <div className="property-tabs">

          <button className="active">
            Featured
          </button>

          <button>
            New
          </button>

          <button>
            Hot Deals
          </button>

          <button>
            For Rent
          </button>

          <button>
            For Sale
          </button>

        </div>


        <div className="property-grid">

          {properties.slice(0, 6).map((property) => (

            <PropertyCard
              key={property.id}
              property={property}
              isFavorite={favorites.includes(property.id)}
              onFavorite={handleFavorite}
            />

          ))}

        </div>

      </section>


      {/* WHY CHOOSE US */}
      <section className="why-section">

        <div className="why-heading">

          <span>
            WHY HARBORS ABODE
          </span>

          <h2>
            Everything you need
            to find your perfect home.
          </h2>

          <p>
            We make finding your next home simple,
            safe, and stress-free.
          </p>

        </div>


        <div className="features-grid">

          <div className="feature-card">

            <div className="feature-icon">
              ✓
            </div>

            <h3>
              Verified Properties
            </h3>

            <p>
              Every property is carefully reviewed
              to give you confidence in your choice.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              🔒
            </div>

            <h3>
              Safe & Secure
            </h3>

            <p>
              Your information and property search
              are handled with care and security.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              24
            </div>

            <h3>
              24/7 Support
            </h3>

            <p>
              Our team is available to help you
              throughout your property journey.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              $
            </div>

            <h3>
              Best Price Guarantee
            </h3>

            <p>
              Find great properties at competitive
              prices that fit your budget.
            </p>

          </div>

        </div>

      </section>


      {/* HOW IT WORKS */}
      <section className="how-section">

        <div className="how-heading">

          <span>
            HOW IT WORKS
          </span>

          <h2>
            Finding your dream home
            is easier than you think.
          </h2>

          <p>
            Follow three simple steps and get closer
            to the place you've always wanted.
          </p>

        </div>


        <div className="steps-container">

          <div className="step-card">

            <div className="step-number">
              01
            </div>

            <div className="step-icon">
              🔍
            </div>

            <h3>
              Search & Explore
            </h3>

            <p>
              Search through our collection of
              beautiful properties and discover
              places that match your needs.
            </p>

          </div>


          <div className="step-card">

            <div className="step-number">
              02
            </div>

            <div className="step-icon">
              ❤️
            </div>

            <h3>
              Choose Your Property
            </h3>

            <p>
              Compare your favorite properties,
              check the details, and choose the
              perfect space for you.
            </p>

          </div>


          <div className="step-card">

            <div className="step-number">
              03
            </div>

            <div className="step-icon">
              🏠
            </div>

            <h3>
              Move In & Enjoy
            </h3>

            <p>
              Complete your property journey and
              move into a place you are proud
              to call home.
            </p>

          </div>

        </div>

      </section>


      {/* ABOUT PREVIEW */}
      <section className="about-preview">

        <div className="about-image">

          <img
            src="/src/assets/house2.jpg"
            alt="Beautiful property"
          />

        </div>

        <div className="about-content">

          <span>
            ABOUT HARBORS ABODE
          </span>

          <h2>
            More than a property.
            It's where life happens.
          </h2>

          <p>
            At Harbors Abode, we believe that a home
            is more than four walls. It's a place where
            memories are created, dreams grow, and
            life happens.
          </p>

          <button
            onClick={() => navigate("/about")}
          >
            Learn More About Us →
          </button>

        </div>

      </section>


      {/* TESTIMONIALS */}
      <section className="testimonial-section">

        <div className="testimonial-heading">

          <span>
            CLIENT STORIES
          </span>

          <h2>
            What our clients say.
          </h2>

          <p>
            Real experiences from people who found
            their perfect spaces with us.
          </p>

        </div>


        <div className="testimonial-grid">

          <div className="testimonial-card">

            <div className="stars">
              ★★★★★
            </div>

            <p>
              "Harbors Abode made finding my new
              apartment incredibly easy. The process
              was smooth and the team was helpful
              throughout."
            </p>

            <h4>
              Sarah Johnson
            </h4>

            <span>
              Home Buyer
            </span>

          </div>


          <div className="testimonial-card">

            <div className="stars">
              ★★★★★
            </div>

            <p>
              "I found exactly what I was looking for.
              The property information was clear and
              the entire experience was excellent."
            </p>

            <h4>
              Daniel Williams
            </h4>

            <span>
              Property Investor
            </span>

          </div>


          <div className="testimonial-card">

            <div className="stars">
              ★★★★★
            </div>

            <p>
              "The team understood what I needed and
              helped me find a beautiful home within
              my budget."
            </p>

            <h4>
              Amanda Brown
            </h4>

            <span>
              Home Renter
            </span>

          </div>

        </div>

      </section>


      {/* CALL TO ACTION */}
      <section className="cta-section">

        <div className="cta-content">

          <span>
            READY TO FIND YOUR HOME?
          </span>

          <h2>
            Your dream space
            is waiting for you.
          </h2>

          <p>
            Start exploring our properties today
            and take the first step toward finding
            a place you'll love.
          </p>

          <div className="cta-buttons">

            <button
              className="cta-primary"
              onClick={() => navigate("/properties")}
            >
              Explore Properties →
            </button>

            <button
              className="cta-secondary"
              onClick={() => navigate("/contact")}
            >
              Contact Us
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Home;