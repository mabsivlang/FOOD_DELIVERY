import React, { useContext } from 'react';
import './FoodItem.css';
import { assets } from '../../assets/assets.js';
import { StoreContext } from '../../context/StoreContext';

const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);
  const count = cartItems[id] || 0;

  return (
    <div className='food-item'>
      <div className="food-item-img-container">
        <img src={image} alt={name} className="food-item-image" />

        {count === 0 ? (
          <img 
            src={assets.add_icon_white} 
            alt="Add" 
            className="add" 
            onClick={() => addToCart(id)} 
          />
        ) : (
          <div className="food-item-counter">
            <img src={assets.remove_icon_red} alt="Remove" onClick={() => removeFromCart(id)} />
            <p>{count}</p>
            <img src={assets.add_icon_green} alt="Add" onClick={() => addToCart(id)} />
          </div>
        )}
      </div>

      <div className="food-item-info">
        <div className="food-item-name-rating">
          <h3>{name}</h3>
          {/* Optional: rating stars */}
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  );
};

export default FoodItem;
