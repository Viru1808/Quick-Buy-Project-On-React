import React, { useState } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './Router/Home';
import Login from './Router/Login';
import Shop from './Router/Shop';
import Dress from './Router/Dress';
import Cart from './Router/Cart';
import Sinup from './Router/Sinup';
import Forgpass from './Router/Forgpass';
import Profile from './Router/Profile';

const App = () => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const updateCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  let router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/signup",
      element: <Sinup />,
    },
    {
      path: "/forgot-password",
      element: <Forgpass />,
    },
    {
      path: "/shop",
      element: <Shop cart={cart} setCart={updateCart} />,
      children: [
        {
          path: "dress",
          element: <Dress cart={cart} setCart={updateCart} />,
        },
      ],
    },
    {
      path: "/cart",
      element: <Cart cart={cart} setCart={updateCart} />,
    },
    {
      path: "/profile",
      element: <Profile />,
    },
  ]);

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;

