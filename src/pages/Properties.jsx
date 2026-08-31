import { useState } from "react";
import properties from "../data/properties";
import PropertyCard from "../components/PropertyCard";
import "./Properties.css";

function Properties() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");

  const filteredProperties = properties.filter((property) => {
    const searchMatch =
      property.name.toLowerCase().includes(search.toLowerCase()) ||
      property.location.toLowerCase().includes(search.toLowerCase());

    const typeMatch =
      type === "All" ||
      property.type?.toLowerCase() === type.toLowerCase();

    const statusMatch =
      status === "All" ||
      property.status?.toLowerCase() === status.toLowerCase();

    return searchMatch && typeMatch && statusMatch;
  });

  return (
    <main className="properties-page">

      {/* HERO */}

      <section className="properties-hero">

        <span>EXPLORE OUR COLLECTION</span>

        <h1>
          Find a place
          <br />
          you'll love.
        </h1>

        <p>
          Browse our collection of beautiful homes,
          apartments, villas, and investment properties.
        </p>

      </section>


      {/* SEARCH */}

      <section className="properties-search-section">

        <div className="properties-search">

          <div className="search-box">

            <span>🔍</span>

            <input
              type="text"
              placeholder="Search by property name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>


          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="All">All Property Types</option>
            <option value="Villa">Villa</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
          </select>


          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="All">All Listings</option>
            <option value="For Sale">For Sale</option>
            <option value="For Rent">For Rent</option>
            <option value="Hot Deal">Hot Deal</option>
          </select>

        </div>

      </section>


      {/* PROPERTIES */}

      <section className="all-properties">

        <div className="properties-heading">

          <div>
            <span>OUR COLLECTION</span>

            <h2>
              Available properties
            </h2>
          </div>

          <p>
            {filteredProperties.length} properties found
          </p>

        </div>


        {filteredProperties.length > 0 ? (

          <div className="property-grid">

            {filteredProperties.map((property) => (

              <PropertyCard
                key={property.id}
                property={property}
              />

            ))}

          </div>

        ) : (

          <div className="no-properties">

            <div>🏠</div>

            <h3>
              No properties found
            </h3>

            <p>
              Try changing your search or filters.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setType("All");
                setStatus("All");
              }}
            >
              Clear Filters
            </button>

          </div>

        )}

      </section>


      {/* CTA */}

      <section className="properties-cta">

        <h2>
          Can't find what you're looking for?
        </h2>

        <p>
          Tell us what you need and our team will help
          you find the right property.
        </p>

        <a href="/contact">
          Talk to Our Team →
        </a>

      </section>

    </main>
  );
}

export default Properties;