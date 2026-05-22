import { Link } from "react-router-dom";

const Nav = (props) => {
  const cartQuantity = props.cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>
      <Link to="/cart">Cart ({cartQuantity})</Link>
    </nav>
  );
};

export default Nav;