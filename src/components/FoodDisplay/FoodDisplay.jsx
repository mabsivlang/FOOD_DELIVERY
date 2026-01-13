import React, { useContext } from 'react';
import './FoodDisplay.css';
import { StoreContext } from '../../context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';

function FoodDisplay({ category = "All" }) {
  const { food_list } = useContext(StoreContext);

  if (!food_list || food_list.length === 0) {
    return <p className='food-display-loading'>Loading dishes...</p>;
  }

  const filteredFood = category === "All"
    ? food_list
    : food_list.filter(item => item.category === category);

  const title = category === "All" 
    ? "Top dishes near you" 
    : `${category} dishes near you`;

  return (
    <div className='food-display'>
      <h2>{title}</h2>

      <div className='food-display-list'>
        {filteredFood.length > 0 ? (
          filteredFood.map(item => (
            <FoodItem
              key={item._id}
              id={item._id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image} />
          ))
        ) : (
          <div className='no-food'>
            <p>No dishes available in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default FoodDisplay;