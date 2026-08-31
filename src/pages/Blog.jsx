import { Link } from "react-router-dom";
import "./Blog.css";

const posts = [
  {
    id: 1,
    category: "HOME & LIVING",
    title: "How to Choose the Perfect Home for Your Lifestyle",
    text: "Discover the important things to consider before choosing your next home.",
    date: "August 20, 2026",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    category: "REAL ESTATE",
    title: "5 Things to Check Before Buying a Property",
    text: "A simple guide to help you make a confident property purchase.",
    date: "August 15, 2026",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    category: "INVESTMENT",
    title: "Why Real Estate Can Be a Smart Investment",
    text: "Learn some important factors to consider when investing in property.",
    date: "August 10, 2026",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    category: "HOME TIPS",
    title: "Simple Ways to Make Your New House Feel Like Home",
    text: "Turn your new space into a comfortable and beautiful place to live.",
    date: "August 5, 2026",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    category: "RENTING",
    title: "Renting a Home: What You Should Know",
    text: "Important things to consider when searching for your next rental.",
    date: "July 28, 2026",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    category: "GUIDE",
    title: "Your First Property Search Made Easy",
    text: "Follow these simple steps to make your property search easier.",
    date: "July 20, 2026",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
  },
];

function Blog() {
  return (
    <main className="blog-page">

      {/* HERO */}
      <section className="blog-hero">
        <div>
          <span>HARBORS ABODE JOURNAL</span>

          <h1>
            Ideas, insights &
            <br />
            inspiration.
          </h1>

          <p>
            Helpful real estate advice, home inspiration,
            property guides, and ideas for better living.
          </p>
        </div>
      </section>


      {/* BLOG */}
      <section className="blog-section">

        <div className="blog-heading">
          <div>
            <span>LATEST ARTICLES</span>

            <h2>
              From our journal
            </h2>
          </div>

          <p>
            Explore our latest stories and property tips.
          </p>
        </div>


        {/* CATEGORIES */}
        <div className="blog-categories">
          <button className="active">All</button>
          <button>Real Estate</button>
          <button>Home & Living</button>
          <button>Investment</button>
          <button>Home Tips</button>
        </div>


        {/* POSTS */}
        <div className="blog-grid">

          {posts.map((post) => (
            <article className="blog-card" key={post.id}>

              <div className="blog-image">

                <img
                  src={post.image}
                  alt={post.title}
                />

                <span>
                  {post.category}
                </span>

              </div>


              <div className="blog-content">

                <small>
                  {post.date}
                </small>

                <h3>
                  {post.title}
                </h3>

                <p>
                  {post.text}
                </p>

                <Link to={`/blog/${post.id}`}>
                  Read Article →
                </Link>

              </div>

            </article>
          ))}

        </div>

      </section>


      {/* NEWSLETTER */}
      <section className="blog-newsletter">

        <div>
          <span>STAY INFORMED</span>

          <h2>
            Get real estate tips
            <br />
            in your inbox.
          </h2>

          <p>
            Subscribe for helpful property advice,
            home ideas, and updates from Harbors Abode.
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
            placeholder="Enter your email address"
            required
          />

          <button type="submit">
            Subscribe
          </button>
        </form>

      </section>


      {/* CTA */}
      <section className="blog-cta">

        <h2>
          Looking for your next home?
        </h2>

        <p>
          Let us help you find a space that feels like home.
        </p>

        <Link to="/properties">
          Explore Properties →
        </Link>

      </section>

    </main>
  );
}

export default Blog;