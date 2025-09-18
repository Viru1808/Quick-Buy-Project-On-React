import React from 'react';
import { Link } from 'react-router-dom';
import './cart.css'

const Cart = ({ cart, setCart }) => {

    const increment = (id) => {
        const newCart = cart.map(item =>
            item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        );
        setCart(newCart);
    }

    const decrement = (id) => {
        const newCart = cart
            .map(item =>
                item.id === id ? { ...item, quantity: item.quantity - 1 } : item
            )
            .filter(item => item.quantity > 0);
        setCart(newCart);
    }

    const removeItem = (id) => {
        const newCart = cart.filter(item => item.id !== id);
        setCart(newCart);
    }

    return (
        <div style={{ padding: "20px" }}>
            <h2>🛒 Your Cart</h2>
            {cart.length === 0 ? (
                <h3>No items in the cart</h3>
            ) : (
                cart.map((item) => (
                    <div key={item.id} className="cart-item">
                        <img src={item.images[0]} alt={item.title} />
                        <div className="cart-item-info">
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                            <p>Price: ₹{item.price}</p>
                            <p>Rating: {item.rating}</p>
                            <p>Category: {item.category}</p>
                            <p>Quantity: {item.quantity}</p>
                            <div className="cart-actions">
                                <button onClick={() => increment(item.id)}>+</button>
                                <button onClick={() => decrement(item.id)}>-</button>
                                <button onClick={() => removeItem(item.id)}>Remove</button>
                            </div>
                        </div>
                    </div>
                ))
            )}
            <Link to="/shop/dress">
                <button>BACK TO SHOP</button>
            </Link>
        </div>

    );
};

export default Cart;
