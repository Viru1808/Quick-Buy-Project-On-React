import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import "./Home.css"

const Home = () => {
    return (
        <div className="home-container">
            <h1>Welcome to Our Shopping Site</h1>
            <p>Explore our collection of dresses and more!</p>
            <Link to="/login">
                <button>Click here to login</button>
            </Link>
            <div className="outlet-container">
                <Outlet></Outlet>
            </div>
        </div>
    )
}

export default Home
