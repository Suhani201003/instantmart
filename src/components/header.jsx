
import React, { useState } from 'react';
import { MapPin, Search, User, ShoppingCart, ChevronDown } from 'lucide-react';
import './header.css';

const Header = ({ cartCount, searchText, setSearchText }) => {


  const [selectedLocation, setSelectedLocation] = useState(null);
  const [showLocationModal, setShowLocationModal] = useState(false);

  return (
    <>
      <div className="header-container">
        <div className="header-flex-container">
          <div className="header-wrapper">
            <div className="header-content">
              <div className="logo-container">
                <h1 className="logo-text">Instamart</h1>
              </div>
              <div 
                className="location-button"
                onClick={() => setShowLocationModal(true)}
              >
                <MapPin size={18} color="#686b78" strokeWidth={2.5} />
                <div className="location-content">
                  <div className="location-title">
                    {selectedLocation || 'Add your location'}
                  </div>
                  <div className="location-subtitle">
                    To see items in your area
                  </div>
                </div>
                <ChevronDown size={16} color="#686b78" />
              </div>
              <div className="header-spacer"></div>

              <div className="header-actions">
                
                <button className="action-button">
                  <Search size={20} strokeWidth={2} />
                  <span>Search</span>
                </button>

                <input
                type="text"
                placeholder="Search for atta, adrak, amla..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="search-input"
                />

                <button className="action-button">
                  <User size={20} strokeWidth={2} />
                  <span>Account</span>
                </button>

                <button className="cart-button">
                <ShoppingCart size={20} strokeWidth={2} />
                <span>Cart</span>

                {   cartCount > 0 && (
                <span className="cart-count">{cartCount}</span>
                )}
                </button>


              </div>
            </div>
          </div>

          <div className="header-border"></div>
        </div>
      </div>

      {showLocationModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowLocationModal(false)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="modal-title">Enter your location</h2>
            <input
              type="text"
              placeholder="Search for area, street name..."
              className="modal-input"
            />
            <button
              onClick={() => {
                setSelectedLocation('New York, 10001');
                setShowLocationModal(false);
              }}
              className="modal-button"
            >
              Confirm Location
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
