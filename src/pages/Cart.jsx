import { useState } from "react";
import CheckoutModal from "../components/CheckoutModal";

const Cart = (props) => {
  const cart = props.cart;
  const [showCheckoutMessage, setShowCheckoutMessage] = useState(false);

  const total = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  return (
    <section id="cart">
      <div className="container">
        <h2 className="section__title">Cart</h2>

        {cart.length === 0 ? (
          <p className="cart__empty">Your cart is empty.</p>
        ) : (
          <div className="cart__wrapper">
            {cart.map((item) => {
              return (
                <div className="cart__item" key={item.id}>
                  <figure className="cart__img--wrapper">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="cart__img"
                    />
                  </figure>

                  <div className="cart__details">
                    <h3 className="cart__title">{item.title}</h3>
                    <p className="cart__price">${item.price}</p>

                    <div className="cart__quantity">
                      <button onClick={() => props.updateQuantity(item.id, -1)}>
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => props.updateQuantity(item.id, 1)}>
                        +
                      </button>
                    </div>

                    <button
                      className="cart__remove"
                      onClick={() => props.removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>

                  <div className="cart__subtotal">
                    Subtotal: ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              );
            })}

            <div className="cart__total">Total: ${total.toFixed(2)}</div>

            <div className="checkout__btn--wrapper">
              <button
                className="checkout__btn"
                onClick={() => setShowCheckoutMessage(true)}
              >
                Checkout
              </button>
            </div>

            {showCheckoutMessage && (
              <CheckoutModal onClose={() => setShowCheckoutMessage(false)} />
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Cart;
