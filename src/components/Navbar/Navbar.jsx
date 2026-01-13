import React, { useState, useContext } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets.js'
import { Link } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home")
  const { cartItems } = useContext(StoreContext)
  
  const totalItems = Object.values(cartItems).reduce((a, b) => a + b, 0)

  return (
    <nav className='navbar'>
      {/* Logo */}
      <img src={assets.logo} alt="Logo" className="logo" />

      {/* Menu */}
      <ul className='navbar-menu'>
        <li className={menu === "home" ? "active" : ""}>
          <Link to='/' onClick={() => setMenu("home")}>Home</Link>
        </li>
        <li className={menu === "menu" ? "active" : ""}>
          <a href='#explorer-menu' onClick={() => setMenu("menu")}>Menu</a>
        </li>
        <li className={menu === "contact" ? "active" : ""}>
          <a href='#footer' onClick={() => setMenu("contact")}>Contact</a>
        </li>
        <li className='cart-link'>
          <Link to='/cart'>Cart <span className='cart-number'>( {totalItems} )</span></Link>
        </li>
      </ul>

      {/* Sign In */}
      <button onClick={() => setShowLogin(true)}>Sign In</button>
    </nav>
  )
}

export default Navbar
