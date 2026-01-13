import React from 'react';
import './AppDownload.css';
import { assets } from '../../assets/assets.js';

const AppDownload = () => {
  const handleAppStoreClick = () => {
    // Handle App Store redirect
    window.open('https://apps.apple.com', '_blank');
  };

  const handlePlayStoreClick = () => {
    // Handle Play Store redirect
    window.open('https://play.google.com', '_blank');
  };

  return (
    <div className='app-download' id='app-download'>
      <div className='app-download-content'>
        <div className="app-download-text">
          <p>
            Experience Tomato Like Never Before
          </p>
          <div className="app-download-subtitle">
            Download our app for exclusive features, faster ordering, 
            and personalized recommendations.
          </div>
        </div>
        
        <div className="app-download-platforms">
          <button 
            className="download-btn play-store" 
            onClick={handlePlayStoreClick}
            aria-label="Download on Google Play Store"
          >
            <img src={assets.play_store} alt="Download on Google Play Store" />
          </button>
          
          <button 
            className="download-btn app-store" 
            onClick={handleAppStoreClick}
            aria-label="Download on Apple App Store"
          >
            <img src={assets.app_store} alt="Download on Apple App Store" />
          </button>
        </div>
        
        {/* Optional stats/features section */}
        <div className="app-features">
          <div className="feature-item">
            <span className="feature-icon">🚀</span>
            <span className="feature-number">4.9</span>
            <span className="feature-text">App Store Rating</span>
          </div>
          
          <div className="feature-item">
            <span className="feature-icon">⏱️</span>
            <span className="feature-number">30s</span>
            <span className="feature-text">Average Order Time</span>
          </div>
          
          <div className="feature-item">
            <span className="feature-icon">👥</span>
            <span className="feature-number">50K+</span>
            <span className="feature-text">Active Users</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AppDownload;