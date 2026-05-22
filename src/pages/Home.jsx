import Featured from "../components/Featured";
import Hero from "../components/Hero";
import Products from "../components/Products";

const Home = (props) => {
  return (
    <div>
      <Hero />
      <Featured addToCart={props.addToCart} />
      <Products addToCart={props.addToCart} />
    </div>
  );
};

export default Home;