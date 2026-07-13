import { useContext } from "react";
import { CartContext } from "./CartContext";

export default function Cart() {
  const {
  cart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} = useContext(CartContext);

const subtotal = cart.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);

const shipping = subtotal > 0 ? 150 : 0;

const tax = subtotal * 0.18; 

const grandTotal = subtotal + shipping + tax;

  return (
    <div className="cart">
  <div className="cart-left">
    <h1>Your Bag</h1>
     
    {cart.length === 0 ? (
      <h3>Your cart is empty</h3>
    ) : (
      cart.map((item) => (
        <div className="cart-one" key={item.id}>
          <img
            src={item.photo[0]}
            alt={item.productname}
            width="150"
          />

          <div className="cart-head">
            <div className="cart-h">
              <h2>{item.productname}</h2>
              <h3>₹{item.price * item.quantity}</h3>
            </div>
            <div className="cart-two">
              <div className="cart-t">
                <h6>Size</h6>
                <p>{item.selectedSize}</p>
              </div>
                   
              <div className="cart-tw">
                <h6>Quantity</h6>

                <button onClick={() => decreaseQuantity(item.id)}>
                  -
                </button>

                <span>{item.quantity}</span>

                <button onClick={() => increaseQuantity(item.id)}>
                  +
                </button>
              </div>

              
            </div>

            <button onClick={() => removeFromCart(item.id)}>
             <i class="bi bi-x-lg"></i> Remove
            </button>
          </div>
        </div>
      ))
    )}
    
  </div>

  {cart.length > 0 && (
    <div className="cart-summary">
      <h2>Order Summary</h2>

      <div className="summary-row">
        <span>Subtotal</span>
        <span>₹{subtotal.toFixed(2)}</span>
      </div>

      <div className="summary-row">
        <span>Shipping</span>
        <span>₹{shipping.toFixed(2)}</span>
      </div>

      <div className="summary-row">
        <span>Tax (18%)</span>
        <span>₹{tax.toFixed(2)}</span>
      </div>

      <hr />

      <div className="summary-row total">
        <strong>Grand Total</strong>
        <strong>₹{grandTotal.toFixed(2)}</strong>
      </div>

      <button className="checkout-btn">
        Proceed to Checkout
      </button>
      <p><i class="bi bi-truck"></i>  complimentary express shipping on orders over $1000</p>
      <p> <i class="bi bi-lock-fill"></i>  Secure payment processing with high-level encryption</p>
    </div>
  )}
</div>
  );
}