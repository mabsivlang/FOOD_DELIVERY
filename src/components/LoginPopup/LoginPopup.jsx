import React, { useState } from 'react';
import './LoginPopup.css';
import { assets } from '../../assets/assets.js';
import Swal from 'sweetalert2'; // 1. Import SweetAlert2

const LoginPopup = ({ setShowLogin }) => {
  const [currState, setCurrState] = useState("Login"); // Login or Sign Up
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleInputChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission

    // 2. Show SweetAlert on form submit
    Swal.fire({
      title: `${currState} Successful!`,
      text: `You have been successfully ${currState === 'Login' ? 'logged in' : 'signed up'}.`,
      icon: 'success',
      confirmButtonText: 'Continue',
      confirmButtonColor: 'tomato', // Matches your theme
    }).then((result) => {
      // 3. Close the popup after user clicks "Continue"
      if (result.isConfirmed) {
        setShowLogin(false);
      }
    });

    // In a real app, you would validate and send data to your backend here
    console.log('Form Data:', formData);
  };

  return (
    <div className='login-popup'>
      <form 
        className="login-popup-container" 
        onSubmit={handleSubmit} // 4. Attach the new handler
      >
        {/* Title + Close */}
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img 
            onClick={() => setShowLogin(false)} 
            src={assets.cross_icon} 
            alt="Close" 
          />
        </div>

        {/* Inputs */}
        <div className="login-popup-inputs">
          {currState === "Sign Up" && (
            <input 
              type="text" 
              name="name"
              placeholder='Your name' 
              required 
              value={formData.name}
              onChange={handleInputChange}
            />
          )}
          <input 
            type="email" 
            name="email"
            placeholder='Your email' 
            required 
            value={formData.email}
            onChange={handleInputChange}
          />
          <input 
            type="password" 
            name="password"
            placeholder='Password' 
            required 
            value={formData.password}
            onChange={handleInputChange}
          />
        </div>

        {/* Submit Button */}
        <button type="submit">
          {currState === "Sign Up" ? "Create Account" : "Login"}
        </button>

        {/* Terms */}
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the Terms of Use & Privacy Policy</p>
        </div>

        {/* Switch Login/Sign Up */}
        {currState === "Login" ? (
          <p className="login-switch">
            Create a new account?{" "}
            <span onClick={() => setCurrState("Sign Up")}>Sign Up</span>
          </p>
        ) : (
          <p className="login-switch">
            Already have an account?{" "}
            <span onClick={() => setCurrState("Login")}>Login</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopup;