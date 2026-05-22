const DisclaimerModal = (props) => {
  return (
    <section id="disclaimer">
      <div className="disclaimer__modal">
        <h2 className="disclaimer__title">Fan-Made Practice Project</h2>

        <p className="disclaimer__para">
          This is a fan-made practice project created for coding and portfolio
          purposes only. I chose to build this project around my interests
          because learning React feels more meaningful and motivating when I
          care about what I am creating.
        </p>

        <p className="disclaimer__para">
          <p className="disclaimer__para">
            The products, images, names, and branding used on this website are
            fictional, fan-inspired, and created for demonstration purposes.
            Some product images are AI-generated placeholders. This site is not
            an official store and is not affiliated with BTS, HYBE, BT21, or any
            related brands. No products are actually for sale.
          </p>{" "}
        </p>

        <button className="disclaimer__btn" onClick={props.onClose}>
          I Understand
        </button>
      </div>
    </section>
  );
};

export default DisclaimerModal;
