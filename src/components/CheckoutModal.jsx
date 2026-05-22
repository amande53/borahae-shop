const CheckoutModal = (props) => {
  return (
    <section id="checkoutModal">
      <div className="checkout__modal">
        <p className="checkout__eyebrow">Checkout Complete</p>

        <h2 className="checkout__title">You made it to checkout 💜</h2>

        <p className="checkout__para">
          This is a fictional ecommerce project built to practice React,
          routing, product data, cart state, and UI logic.
        </p>

        <p className="checkout__para">
          No products are actually for sale — but if you enjoyed the experience,
          maybe this is your sign to hire me.
        </p>

        <div className="checkout__contact-card">
          <p className="checkout__contact-title">Interested in working together?</p>
          <p className="checkout__contact-text">
            I’d love to connect about frontend opportunities, portfolio feedback,
            or junior developer roles.
          </p>

          <a
            href="mailto:amanda.anderson.dev@gmail.com"
            className="checkout__contact"
            target="_blank"
            rel="noreferrer"
          >
            Contact Amanda
          </a>
        </div>

        <button className="checkout__btn checkout__btn--secondary" onClick={props.onClose}>
          Back to Shopping
        </button>
      </div>
    </section>
  );
};

export default CheckoutModal;