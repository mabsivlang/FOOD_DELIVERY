import React, { useContext } from 'react';
import './Cart.css';
import { StoreContext } from '../../context/StoreContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, food_list, removeFromCart, getTotalCartAmount, addToCart } =
    useContext(StoreContext);

  const navigate = useNavigate();

  const cartArray = food_list.filter(item => cartItems[item._id] > 0);

  if (cartArray.length === 0) {
    return <h2 style={{ textAlign: 'center', marginTop: '100px' }}>Your cart is empty</h2>;
  }

  return (
    <div className="cart">
      <div className="cart-items-title">
        <p>Item</p>
        <p>Name</p>
        <p>Quantity</p>
        <p>Price</p>
        <p>Total</p>
        {/* <p>Remove</p> */}
      </div>
      <hr />

      {cartArray.map(item => (
        <div key={item._id} className="cart-items-item">
          <img src={item.image} alt={item.name} />
          <p>{item.name}</p>
          <div className="cart-item-quantity">
            <button 
              className="quantity-btn minus" 
              onClick={() => removeFromCart(item._id)}
              aria-label="Decrease quantity"
            >
              -
            </button>
            <span className="quantity-value">{cartItems[item._id]}</span>
            <button 
              className="quantity-btn plus" 
              onClick={() => addToCart(item._id)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <p>${item.price}</p>
          <p>${(item.price * cartItems[item._id]).toFixed(2)}</p>
          {/* <button 
            className="cross" 
            onClick={() => removeFromCart(item._id)}
            aria-label="Remove item"
          >
            ×
          </button> */}
        </div>
      ))}

      <hr />
      <div className="cart-bottom">
        <div className="cart-total">
          <div className="cart-total-details">
            <p>Subtotal</p>
            <p>${getTotalCartAmount().toFixed(2)}</p>
          </div>
          <hr />
          <button onClick={() => navigate('/order')}>Checkout</button>
        </div>

        <div className="cart-promocode">
          <p>Have a promo code?</p>
          <div className="cart-promocode-input">
            <input type="text" placeholder="Enter code" />
            <button>Apply</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;