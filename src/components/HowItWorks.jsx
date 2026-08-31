function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: "🔎",
      title: "Search & Explore",
      description:
        "Browse our collection of properties and discover spaces that match your needs, lifestyle, and budget.",
    },
    {
      number: "02",
      icon: "🏡",
      title: "Choose Your Property",
      description:
        "Compare your favorite properties, check their features, and select the one that feels right for you.",
    },
    {
      number: "03",
      icon: "📅",
      title: "Schedule a Visit",
      description:
        "Book a convenient time to visit the property and experience your potential new home in person.",
    },
    {
      number: "04",
      icon: "✨",
      title: "Move In & Enjoy",
      description:
        "Complete the process with our support and settle into a space you can proudly call home.",
    },
  ];

  return (
    <section className="how-section">

      <div className="how-heading">
        <span>HOW IT WORKS</span>

        <h2>
          Your dream home is
          <br />
          just four steps away.
        </h2>

        <p>
          We've made finding your next home simple, clear,
          and stress-free.
        </p>
      </div>

      <div className="steps-container">

        {steps.map((step) => (
          <div className="step-card" key={step.number}>

            <div className="step-top">
              <span className="step-number">
                {step.number}
              </span>

              <div className="step-icon">
                {step.icon}
              </div>
            </div>

            <h3>{step.title}</h3>

            <p>{step.description}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default HowItWorks;