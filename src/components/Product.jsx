import { Link } from "react-router-dom";

const Product = (item) => {
  return (
    <Link to={`/products/${item.id}`} className="product__link">
      <div className="product">
        <div className="container">
          <div className="row">
            <figure className="product__img--wrapper">
              <img
                src={item.image}
                alt={item.title}
                className={`product__img ${
                  item.title === "Hope Box Album"
                    ? "product__img--hope-box"
                    : ""
                }`}
              />
            </figure>

            <div className="product__details">
              <h2 className="product__title">{item.title}</h2>
              <p className="product__price">${item.price}</p>

              <button
                onClick={(event) => {
                  event.preventDefault();

                  if (item.addToCart) {
                    item.addToCart(item);
                  }
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Product;
