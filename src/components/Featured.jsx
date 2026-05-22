import { useState } from "react";
import Product from "./Product";
import products from "../data";
import HireMeModal from "./HireMeModal";

const Featured = (props) => {
  const featuredProducts = products.slice(9, 12);
  const [showHireMeModal, setShowHireMeModal] = useState(false);

  return (
    <section id="featured">
      <div className="container">
        <div className="row">
          <div className="featured__description">
            <h2 className="section__title">Featured Drop</h2>

            <p className="section__para">
              Explore a curated collection of fan-inspired albums, lightsticks,
              apparel, accessories, and collectibles created for a coding
              practice storefront.
            </p>

            <button className="btn" onClick={() => setShowHireMeModal(true)}>
              View Featured Items
            </button>
          </div>

          <div className="featured__products">
            {featuredProducts.map((item) => {
              return (
                <Product
                  key={item.id}
                  id={item.id}
                  title={item.title}
                  price={item.price}
                  image={item.image}
                  addToCart={props.addToCart}
                />
              );
            })}
          </div>
        </div>
      </div>

      {showHireMeModal && (
        <HireMeModal onClose={() => setShowHireMeModal(false)} />
      )}
    </section>
  );
};

export default Featured;