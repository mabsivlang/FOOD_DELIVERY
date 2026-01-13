import React from 'react';
import './Footer.css';
import { assets } from '../../assets/assets.js';

const Footer = () => {
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    alert('Thank you for subscribing!');
  };

  return (
    <footer className='footer' id='footer'>
      <div className='footer-content'>
        {/* Left Section */}
        <div className="footer-content-left">
          <img src={assets.logo} alt="Tomato Logo" className="footer-logo"/>
          <p>Delivering delicious food to your doorstep with passion and precision.</p>
          <div className="footer-social-icons">
            <a href="#" aria-label="Facebook"><img src={assets.facebook_icon} alt="Facebook" /></a>
            <a href="#" aria-label="Twitter"><img src={assets.twitter_icon} alt="Twitter" /></a>
            <a href="#" aria-label="LinkedIn"><img src={assets.linkedin_icon} alt="LinkedIn" /></a>
          </div>
          
          {/* Newsletter Subscription */}
          <div className="footer-newsletter">
            <p>Subscribe for exclusive offers</p>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input 
                type="email" 
                placeholder="Your email address" 
                required 
                aria-label="Email address for newsletter"
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>

        {/* Center Section */}
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#delivery">Delivery</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+855 87 508 869</li>
            <li>mabsivlang@gmail.com</li>
          </ul>
        </div>
      </div>

      <hr />

      {/* <p className='footer-copyright'>
        {new Date().getFullYear()} Tomato. All Rights Reserved.
      </p> */}
    </footer>
  );
}

export default Footer;