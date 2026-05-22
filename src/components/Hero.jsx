import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section id="hero">
      <div className="container">
        <div className="row">
          <div className="hero__description">
            <h1 className="hero__title">
              Fan-inspired merch for your purple heart.
            </h1>
            <p className="hero__para">
              A fictional K-pop inspired ecommerce project built with React to
              practice components, routing, product data, and cart
              functionality.
            </p>
            <Link
              to="/products"
              className="btn"
              onClick={() => window.scrollTo(0, 0)}
            >
              Shop Collection
            </Link>
          </div>
          <figure className="hero__img--wrapper">
            <div className="hero__visual">
              <span className="hero__visual--eyebrow">
                Fictional Shop · Real React Skills
              </span>
              <h2>Built with React.</h2>
              <p>Powered by purple.</p>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
