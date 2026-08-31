function Testimonials() {
  const testimonials = [
    {
      name: "Amara Williams",
      role: "Homeowner",
      text: "Harbors Abode made finding our new home incredibly easy. The process was smooth and the team was always available to help.",
      image: "https://i.pravatar.cc/100?img=47",
    },
    {
      name: "Daniel Brooks",
      role: "Property Investor",
      text: "The quality of the properties listed here is impressive. I found exactly what I was looking for without wasting time.",
      image: "https://i.pravatar.cc/100?img=12",
    },
    {
      name: "Sophia Carter",
      role: "Homeowner",
      text: "From searching to moving in, everything felt organized and professional. I would definitely recommend Harbors Abode.",
      image: "https://i.pravatar.cc/100?img=32",
    },
  ];

  return (
    <section className="testimonials">

      <div className="testimonial-heading">
        <span>WHAT OUR CLIENTS SAY</span>

        <h2>
          Loved by people
          <br />
          who found their home.
        </h2>

        <p>
          Real experiences from people who trusted Harbors Abode
          with their property journey.
        </p>
      </div>

      <div className="testimonial-grid">

        {testimonials.map((testimonial, index) => (
          <div className="testimonial-card" key={index}>

            <div className="stars">
              ★★★★★
            </div>

            <p>"{testimonial.text}"</p>

            <div className="client">

              <img
                src={testimonial.image}
                alt={testimonial.name}
              />

              <div>
                <h4>{testimonial.name}</h4>
                <span>{testimonial.role}</span>
              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Testimonials;