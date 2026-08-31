import "./Contact.css";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been received.");

    e.target.reset();
  };

  return (
    <main className="contact-page">

      {/* HERO */}
      <section className="contact-hero">

        <div>

          <span>GET IN TOUCH</span>

          <h1>
            Let's find your
            <br />
            perfect space.
          </h1>

          <p>
            Have a question about a property or need help
            finding a home? Our team is ready to help.
          </p>

        </div>

      </section>


      {/* CONTACT SECTION */}
      <section className="contact-section">

        <div className="contact-info">

          <span>CONTACT US</span>

          <h2>
            We're here to
            <br />
            help you.
          </h2>

          <p>
            Reach out to us through any of the channels below.
            We'd love to hear from you.
          </p>


          {/* EMAIL */}
          <a
            href="mailto:suresalvation01@gmail.com"
            className="contact-item"
          >

            <div className="contact-icon">
              ✉
            </div>

            <div>
              <small>Email Us</small>
              <strong>
                suresalvation01@gmail.com
              </strong>
            </div>

          </a>


          {/* PHONE */}
          <a
            href="tel:+2348147250714"
            className="contact-item"
          >

            <div className="contact-icon">
              ☎
            </div>

            <div>
              <small>Call Us</small>
              <strong>
                +234 8147250714
              </strong>
            </div>

          </a>


          {/* WHATSAPP */}
          <a
            href="https://wa.me/2348147250714"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >

            <div className="contact-icon">
              ◉
            </div>

            <div>
              <small>WhatsApp</small>
              <strong>
                Chat with us
              </strong>
            </div>

          </a>


          {/* ADDRESS */}
          <div className="contact-item">

            <div className="contact-icon">
              📍
            </div>

            <div>
              <small>Our Office</small>

              <strong>
                24 Harbor Avenue,
                <br />
                Lagos, Nigeria
              </strong>
            </div>

          </div>

        </div>


        {/* FORM */}
        <div className="contact-form-container">

          <div className="contact-form-header">

            <span>SEND A MESSAGE</span>

            <h2>
              Tell us what
              <br />
              you're looking for.
            </h2>

          </div>


          <form onSubmit={handleSubmit}>

            <div className="form-row">

              <div className="form-group">

                <label>
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Your name"
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="suresalvation01@gmail.com"
                  required
                />

              </div>

            </div>


            <div className="form-group">

              <label>
                I'm interested in
              </label>

              <select required>

                <option value="">
                  Select an option
                </option>

                <option>
                  Buying a property
                </option>

                <option>
                  Renting a property
                </option>

                <option>
                  Selling a property
                </option>

                <option>
                  Property investment
                </option>

                <option>
                  General enquiry
                </option>

              </select>

            </div>


            <div className="form-group">

              <label>
                Message
              </label>

              <textarea
                rows="6"
                placeholder="Tell us how we can help..."
                required
              ></textarea>

            </div>


            <button type="submit">
              Send Message →
            </button>

          </form>

        </div>

      </section>


      {/* QUICK CONTACT */}
      <section className="quick-contact">

        <div>

          <span>NEED QUICK HELP?</span>

          <h2>
            Chat with us on WhatsApp.
          </h2>

          <p>
            Get quick answers about properties,
            prices, availability, and viewings.
          </p>

        </div>


        <a
          href="https://wa.me/2348147250714"
          target="_blank"
          rel="noreferrer"
        >
          Chat on WhatsApp →
        </a>

      </section>

    </main>
  );
}

export default Contact;