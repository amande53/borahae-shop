import Product from "./Product";
import products from "../data";
import { Link } from "react-router-dom";

const Products = (props) => {
  return (
    <section id="products">
      <div className="container">
        <h2 className="section__title">Shop Products</h2>

        <p className="section__para">
          Browse fictional products designed to practice real ecommerce features
          like product cards, categories, cart actions, and dynamic pages.
        </p>

        <div className="products__list">
          {products.slice(0, 3).map((item) => {
            return (
              <Product
                key={item.id}
                id={item.id}
                title={item.title}
                price={item.price}
                image={item.image}
                addToCart ={props.addToCart}
              />
            );
          })}
        </div>

        <div className="products__btn--wrapper">
          <Link
            to="/products"
            className="btn"
            onClick={() => window.scrollTo(0,0)}>
            View More
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;