import React, { useContext, useState } from 'react';
import './PlaceOrder.css';
import { StoreContext } from '../../context/StoreContext';

const PlaceOrder = () => {
  const { cartItems, food_list, getTotalCartAmount } = useContext(StoreContext);
  const [showQR, setShowQR] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState('');

  // Filter cart items that have quantity > 0
  const cartDetails = food_list.filter(item => cartItems[item._id] > 0);
  const totalAmount = getTotalCartAmount() + 2; // $2 delivery fee

  // Generate QR code with payment information
  const generateQRCode = () => {
    const qrData = {
      merchant: "Food Delivery App",
      amount: totalAmount.toFixed(2),
      currency: "USD",
      orderId: `ORDER-${Date.now()}`,
      timestamp: new Date().toISOString()
    };
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(JSON.stringify(qrData))}`;
  };

  const handleProceedToPayment = () => {
    setShowQR(true);
    setShowMap(false);
  };

  const handleChooseLocation = () => {
    setShowMap(true);
    setShowQR(false);
  };

  const handleAddressSelect = (address) => {
    setDeliveryAddress(address);
    setShowMap(false);
  };

  const handleConfirmPayment = () => {
    alert('Payment Successful! Your order is being prepared.');
  };

  return (
    <div className="place-order">
      {/* LEFT: Order Summary */}
      <div className="place-order-left">
        <h2 className="title">Your Order</h2>
        {cartDetails.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="order-items">
            {cartDetails.map(item => (
              <div key={item._id} className="order-item">
                <p className="order-item-name">{item.name}</p>
                <p className="order-item-qty">Qty: {cartItems[item._id]}</p>
                <p className="order-item-price">
                  ${item.price} x {cartItems[item._id]} = ${item.price * cartItems[item._id]}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* RIGHT: Payment Section */}
      <div className="place-order-right">
        <h2 className="title">Payment</h2>
        
        {/* Delivery Address Section */}
        <div className="delivery-section">
          <h3>Delivery Address</h3>
          {deliveryAddress ? (
            <div className="selected-address">
              <p>📍 {deliveryAddress}</p>
              <button 
                className="change-address-btn"
                onClick={handleChooseLocation}
              >
                Change Location
              </button>
            </div>
          ) : (
            <button 
              className="choose-location-btn"
              onClick={handleChooseLocation}
            >
              📍 Choose Delivery Location
            </button>
          )}
        </div>

        {/* Payment Summary */}
        <div className="payment-summary">
          <p>Total Items: {cartDetails.reduce((sum, item) => sum + cartItems[item._id], 0)}</p>
          <p>Delivery Fee: $2</p>
          <hr />
          <p className="total-amount">
            Total Payment: ${totalAmount.toFixed(2)}
          </p>
        </div>

        {/* Main Action Buttons */}
        {!showQR && !showMap && (
          <div className="action-buttons">
            <button 
              className="place-order-btn" 
              onClick={handleProceedToPayment}
              disabled={!deliveryAddress}
            >
              Proceed to Payment
            </button>
            {!deliveryAddress && (
              <p className="address-warning">Please select a delivery address first</p>
            )}
          </div>
        )}

        {/* QR Code Payment Section */}
        {showQR && (
          <div className="qr-payment-section">
            <h3>Scan QR Code to Pay</h3>
            <div className="qr-code-container">
              <img 
                src={generateQRCode()} 
                alt="Payment QR Code" 
                className="qr-code"
              />
              <p className="qr-instruction">
                Scan this QR code with your payment app to complete payment of ${totalAmount.toFixed(2)}
              </p>
            </div>
            <div className="payment-actions">
              <button 
                className="confirm-payment-btn"
                onClick={handleConfirmPayment}
              >
                I Have Paid
              </button>
              <button 
                className="back-btn"
                onClick={() => setShowQR(false)}
              >
                Back
              </button>
            </div>
          </div>
        )}

        {/* Google Maps Section */}
        {showMap && (
          <div className="map-section">
            <h3>Choose Delivery Location</h3>
            <div className="map-container">
              {/* Google Maps Embed */}
              <iframe
                title="delivery-map"
                width="100%"
                height="300"
                frameBorder="0"
                scrolling="no"
                marginHeight="0"
                marginWidth="0"
                src="https://maps.google.com/maps?width=100%&height=300&hl=en&q=New%20York%20City+(Your%20Restaurant)&t=&z=14&ie=UTF8&iwloc=B&output=embed"
                className="google-map"
              ></iframe>
              
              {/* Sample addresses */}
              <div className="address-suggestions">
                <h4>Suggested Addresses:</h4>
                <div className="address-options">
                  <button 
                    className="address-option"
                    onClick={() => handleAddressSelect("123 Main St, New York, NY 10001")}
                  >
                    📍 123 Main St, New York, NY 10001
                  </button>
                  <button 
                    className="address-option"
                    onClick={() => handleAddressSelect("456 Park Ave, New York, NY 10022")}
                  >
                    📍 456 Park Ave, New York, NY 10022
                  </button>
                  <button 
                    className="address-option"
                    onClick={() => handleAddressSelect("789 Broadway, New York, NY 10003")}
                  >
                    📍 789 Broadway, New York, NY 10003
                  </button>
                </div>
              </div>
            </div>
            <div className="map-actions">
              <button 
                className="back-btn"
                onClick={() => setShowMap(false)}
              >
                Back
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlaceOrder;