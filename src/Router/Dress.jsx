import React from 'react';
import JSON from "./Product.json";
import './Dress.css';
import { Link, Outlet } from 'react-router-dom';

const Dress = ({ cart, setCart }) => {

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    let newCart;
    if (existing) {
      newCart = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      newCart = [...cart, { ...product, quantity: 1 }];
    }
    setCart(newCart);
  }

  return (
    <div className="dress-container">
  {JSON.products.map((product, i) => (
    <div className="product-card" key={i}>
      <div className="product-image">
        <img src={product.images[0]} alt={product.title} />
      </div>
      <div className="product-info">
        <h3 className="title">{product.title}</h3>
        <p className="description">{product.description}</p>
        <p className="price">₹{product.price}</p>
        <p className="rating">⭐ {product.rating}</p>
        <p className="brand">{product.category}</p>
      </div>
      <Link to="/cart"><button onClick={() => addToCart(product)}>ADD TO CART</button></Link>
    </div>
  ))}
  <div>
    <Outlet></Outlet>
  </div>
</div>
  );
}

export default Dress;
