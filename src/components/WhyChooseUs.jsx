function WhyChooseUs() {
  const features = [
    {
      icon: "✓",
      title: "Verified Properties",
      description:
        "Every property on Harbors Abode is carefully reviewed to give you confidence in your next home.",
    },
    {
      icon: "🔒",
      title: "Safe & Secure",
      description:
        "We prioritize secure transactions and protect your information throughout your property journey.",
    },
    {
      icon: "◷",
      title: "24/7 Support",
      description:
        "Our support team is available whenever you need assistance finding or securing your ideal property.",
    },
    {
      icon: "◆",
      title: "Best Price Guarantee",
      description:
        "We help you discover quality properties at competitive prices that fit your budget.",
    },
  ];

  return (
    <section className="why-section">

      <div className="why-heading">
        <span>WHY HARBORS ABODE?</span>

        <h2>
          More than a property.
          <br />
          It's where your story begins.
        </h2>

        <p>
          Finding a home should feel exciting, not stressful.
          That's why we make every step simple, transparent,
          and focused on you.
        </p>
      </div>

      <div className="features-grid">

        {features.map((feature, index) => (
          <div className="feature-card" key={index}>

            <div className="feature-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

            <a href="#">
              Learn More →
            </a>

          </div>
        ))}

      </div>

    </section>
  );
}

export default WhyChooseUs;