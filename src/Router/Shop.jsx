import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import './Shop.css'

const Shop = () => {
  return (
    <div className="cart-container">
      <nav className="navbar">
        <div className="logo">Bewkoof</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/shop">Shop</Link></li>
          <li><Link to="/cart">Cart</Link></li>
          <li><Link to="/profile">Profile</Link></li>
        </ul>
        <div className="nav-actions">
          <input type="text" placeholder="🔍 Search products..."/>
        </div>
      </nav>

      <div className="cart-content">
        <ul>
          <li>
            <Link className="highlight-btn" to="/shop/dress">See Products</Link>
          </li>
        </ul>
        </div>
        <div className="outlet">
          <Outlet></Outlet>
        </div>
      </div>
  )
}

export default Shop
