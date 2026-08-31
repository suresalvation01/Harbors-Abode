import { Link } from "react-router-dom";
import "./PropertyCard.css";

function PropertyCard({ property, isFavorite, onFavorite }) {
  return (
    <div className="property-card">

      {/* IMAGE */}
      <div className="property-image">

        <img
          src={property.image}
          alt={property.name}
        />

        <span className="property-status">
          {property.status || "Featured"}
        </span>

        <button
          className={`favorite-btn ${
            isFavorite ? "favorite-active" : ""
          }`}
          onClick={() => onFavorite(property.id)}
        >
          {isFavorite ? "♥" : "♡"}
        </button>

      </div>


      {/* INFORMATION */}
      <div className="property-info">

        <p className="property-location">
          📍 {property.location}
        </p>

        <h3>
          {property.name}
        </h3>


        {/* FEATURES */}
        <div className="property-features">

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


        {/* BOTTOM */}
        <div className="property-bottom">

          <div>
            <small>
              Price
            </small>

            <strong>
              {property.price}
            </strong>
          </div>

          <Link
            to={`/property/${property.id}`}
            className="details-btn"
          >
            View Details
          </Link>

        </div>

      </div>

    </div>
  );
}

export default PropertyCard;