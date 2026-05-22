import Product from "../components/Product";
import products from "../data";
import { useState } from "react";

const ProductPage = (props) => {
  
  const [selectedCategory, setSelectedCategory] = useState("");

  const filteredProducts =
    selectedCategory === ""
      ? products
      : products.filter((item) => item.category === selectedCategory);
  return (
    <section id="productPage">
      <div className="container">
        <div className="section__description">
          <h2 className="section__title">Shop Products</h2>
          <select
            name="category"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            <option value="">All Products</option>
            <option value="Albums">Albums</option>
            <option value="Vinyls">Vinyls</option>
            <option value="Merch">Merch</option>
            <option value="Clothing">Clothing</option>
            <option value="Accessories">Accessories</option>
            <option value="Collectibles">Collectibles</option>
          </select>
        </div>

        <div className="productPage__products">
          {filteredProducts.map((item) => {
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
    </section>
  );
};

export default ProductPage;
