import React from 'react';
import headerImg from '../../assets/header_img.png';
import './Header.css';

const Header = () => {
  const handleViewMenu = () => {
    document.getElementById('explorer-menu')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  const handleOrderNow = () => {
    // Handle order now action
    alert('Order placed successfully!');
  };

  return (
    <div 
      className='header'
      style={{ backgroundImage: `url(${headerImg})` }}
      role="banner"
    >
      <div className="header-content-wrapper">
        <div className="header-contents">
          {/* Badge */}
          <div className="header-badge" role="status">
            <span></span>
            <p>Since 2023</p>
          </div>

          {/* Main Heading */}
          <h2>
            Experience Culinary Excellence, Delivered to Your Door
          </h2>

          {/* Description */}
          <p>
            Discover handcrafted dishes made with premium ingredients, 
            delivered fresh to your doorstep. From traditional favorites to 
            innovative creations, every meal is an experience.
          </p>

          {/* Stats */}
          <div className="header-stats" role="group" aria-label="Restaurant statistics">
            <div className="stat-item">
              <div className="stat-number" aria-label="5000 plus orders">5K+</div>
              <div className="stat-label">Deliveries</div>
            </div>
            <div className="stat-item">
              <div className="stat-number" aria-label="4.9 star rating">4.9</div>
              <div className="stat-label">Rating</div>
            </div>
            <div className="stat-item">
              <div className="stat-number" aria-label="24 7 service">24/7</div>
              <div className="stat-label">Service</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="cta-buttons">
            <button 
              className="primary-btn"
              onClick={handleOrderNow}
              aria-label="Order now from our menu"
            >
              <span className="btn-icon">🍽️</span>
              Order Now
            </button>
            
            <button 
              className="secondary-btn"
              onClick={handleViewMenu}
              aria-label="View our complete menu"
            >
              <span className="btn-icon">📋</span>
              View Menu
            </button>
          </div>
        </div>

        {/* Floating Cards */}
        <div className="floating-elements" aria-hidden="true">
          <div className="floating-card">
            <h4>Fresh Ingredients</h4>
            <p>Locally sourced, organic ingredients for every dish</p>
          </div>
          <div className="floating-card">
            <h4>30-Min Delivery</h4>
            <p>Hot and fresh meals delivered in 30 minutes or less</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;