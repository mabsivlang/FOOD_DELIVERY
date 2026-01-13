import React, { useRef, useState, useEffect } from 'react';
import './ExplorerMenu.css';
import { menu_list } from '../../assets/assets.js';

const ExploreMenu = ({ category, setCategory }) => {
  const menuRef = useRef(null);
  const [showPrev, setShowPrev] = useState(false);
  const [showNext, setShowNext] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollLeft = () => {
    if (menuRef.current) {
      menuRef.current.scrollLeft -= 300;
      updateNavButtons();
    }
  };

  const scrollRight = () => {
    if (menuRef.current) {
      menuRef.current.scrollLeft += 300;
      updateNavButtons();
    }
  };

  const updateNavButtons = () => {
    if (menuRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = menuRef.current;
      setShowPrev(scrollLeft > 0);
      setShowNext(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const handleCategoryClick = (menuName, index) => {
    setCategory(prev => prev === menuName ? "All" : menuName);
    setActiveIndex(index);
  };

  useEffect(() => {
    const handleResize = () => {
      updateNavButtons();
    };

    window.addEventListener('resize', handleResize);
    updateNavButtons();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className='explorer-menu' id='explorer-menu'>
      <div className="explorer-menu-header">
        <h1>Explore Our Menu</h1>
        <p className="explorer-menu-subtitle">
          Discover delicious dishes from every category. 
          Tap to filter and find your favorites!
        </p>
      </div>

      <div className="explorer-menu-list-container">
        <button 
          className={`nav-button prev ${showPrev ? 'show' : ''}`}
          onClick={scrollLeft}
          aria-label="Scroll left"
        />
        
        <div className="explorer-menu-list-wrapper">
          <div 
            className='explorer-menu-list'
            ref={menuRef}
            onScroll={updateNavButtons}
          >
            {menu_list.map((item, index) => (
              <div
                key={index}
                className={`explorer-menu-list-item ${
                  category === item.menu_name ? 'active' : ''
                }`}
                onClick={() => handleCategoryClick(item.menu_name, index)}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleCategoryClick(item.menu_name, index);
                  }
                }}
              >
                <div className="image-wrapper">
                  <img
                    src={item.menu_image}
                    alt={item.menu_name}
                    loading="lazy"
                  />
                </div>
                <p>{item.menu_name}</p>
              </div>
            ))}
          </div>
        </div>
        
        <button 
          className={`nav-button next ${showNext ? 'show' : ''}`}
          onClick={scrollRight}
          aria-label="Scroll right"
        />
      </div>

      {/* Optional scroll indicator dots */}
      <div className="scroll-indicator">
        {[0, 1, 2].map((dot, index) => (
          <div 
            key={dot}
            className={`indicator-dot ${activeIndex === index ? 'active' : ''}`}
            onClick={() => {
              if (menuRef.current) {
                menuRef.current.scrollLeft = index * 300;
              }
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default ExploreMenu;