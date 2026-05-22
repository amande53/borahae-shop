const HireMeModal = (props) => {
  return (
    <section id="hireMeModal">
      <div className="hireMe__modal">
        <p className="hireMe__eyebrow">Portfolio Moment</p>

        <h2 className="hireMe__title">You found the featured drop 💜</h2>

        <p className="hireMe__para">
          This fictional storefront was built to practice React, routing,
          reusable components, product data, filtering, cart state, and UI
          logic.
        </p>

        <p className="hireMe__para">
          I built it around something I genuinely care about because learning
          sticks better when the project feels meaningful.
        </p>

        <div className="hireMe__contact-card">
          <p className="hireMe__contact-title">Interested in working together?</p>

          <p className="hireMe__contact-text">
            I’d love to connect about junior frontend roles, portfolio feedback,
            or opportunities where I can keep growing as a developer.
          </p>

          <a
            href="mailto:amanda.anderson.dev@gmail.com"
            className="hireMe__contact"
            target="_blank"
            rel="noreferrer"
          >
            Contact Amanda
          </a>
        </div>

        <button className="hireMe__btn" onClick={props.onClose}>
          Back to Featured Items
        </button>
      </div>
    </section>
  );
};

export default HireMeModal;