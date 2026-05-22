import { useParams } from "react-router-dom";
import Product from "../components/Product";
import products from "../data";

const ProductDetails = (props) => {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <section id="productDetails">
        <div className="container">
          <h2>Product not found</h2>
        </div>
      </section>
    );
  }

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  return (
    <section id="productDetails">
      <div className="container">
        <div className="row">
          <figure className="productDetails__img--wrapper">
            <img
              src={product.image}
              alt={product.title}
              className="productDetails__img"
            />
          </figure>

          <div className="productDetails__info">
            <p className="productDetails__category">{product.category}</p>
            <h1 className="productDetails__title">{product.title}</h1>
            <p className="productDetails__description">{product.description}</p>
            <p className="productDetails__price">${product.price}</p>

            <button className="btn" onClick={() => props.addToCart(product)}>
              Add to Cart
            </button>
          </div>
        </div>

        <div className="related">
          <h2 className="section__title">Related Items</h2>

          <div className="products__list">
            {relatedProducts.map((item) => {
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
    </section>
  );
};

export default ProductDetails;