import { useState } from "react";
import { Link } from "react-router-dom";
import properties from "../data/properties";
import "./Favorites.css";

function Favorites() {
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("harborsFavorites");

    return savedFavorites
      ? JSON.parse(savedFavorites)
      : [];
  });

  const favoriteProperties = properties.filter((property) =>
    favorites.includes(property.id)
  );

  const removeFavorite = (id) => {
    const updatedFavorites = favorites.filter(
      (favoriteId) => favoriteId !== id
    );

    setFavorites(updatedFavorites);

    localStorage.setItem(
      "harborsFavorites",
      JSON.stringify(updatedFavorites)
    );
  };

  return (
    <main className="favorites-page">

      {/* HERO */}

      <section className="favorites-hero">

        <div>

          <span>YOUR COLLECTION</span>

          <h1>
            Properties you
            <br />
            love.
          </h1>

          <p>
            Keep track of the properties that caught
            your attention and come back to them anytime.
          </p>

        </div>

      </section>


      {/* FAVORITES */}

      <section className="favorites-section">

        <div className="favorites-heading">

          <div>

            <span>MY FAVORITES</span>

            <h2>
              Saved Properties
            </h2>

          </div>

          <p>
            {favoriteProperties.length} saved{" "}
            {favoriteProperties.length === 1
              ? "property"
              : "properties"}
          </p>

        </div>


        {favoriteProperties.length > 0 ? (

          <div className="favorites-grid">

            {favoriteProperties.map((property) => (

              <div
                className="favorite-property-card"
                key={property.id}
              >

                <div className="favorite-property-image">

                  <img
                    src={property.image}
                    alt={property.name}
                  />

                  <button
                    onClick={() =>
                      removeFavorite(property.id)
                    }
                  >
                    ♥
                  </button>

                  <span>
                    {property.status || "Featured"}
                  </span>

                </div>


                <div className="favorite-property-content">

                  <small>
                    {property.type || "Property"}
                  </small>

                  <h3>
                    {property.name}
                  </h3>

                  <p>
                    📍 {property.location}
                  </p>


                  <div className="favorite-features">

                    <span>
                      🛏 {property.beds} Beds
                    </span>

                    <span>
                      🛁 {property.baths} Baths
                    </span>

                    <span>
                      📐 {property.area} sq ft
                    </span>

                  </div>


                  <div className="favorite-bottom">

                    <strong>
                      {property.price}
                    </strong>

                    <Link
                      to={`/property/${property.id}`}
                    >
                      View Details →
                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="empty-favorites">

            <div className="empty-heart">
              ♡
            </div>

            <h2>
              No saved properties yet
            </h2>

            <p>
              When you find a property you love,
              click the heart icon to save it here.
            </p>

            <Link to="/properties">
              Explore Properties →
            </Link>

          </div>

        )}

      </section>

    </main>
  );
}

export default Favorites;