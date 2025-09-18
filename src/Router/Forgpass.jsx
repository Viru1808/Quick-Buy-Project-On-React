import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Forgpass.css'

const Forgpass = () => {
    let [state, setState] = useState({
        password: "",
        confirmPassword: ""
    })

    let handleChange = (e) => {
        let { name, value } = e.target
        setState({ ...state, [name]: value })
    }

    let handleSubmit = (e) => {
        e.preventDefault()
        if (state.password === state.confirmPassword) {
            alert("Password reset successful", state.password);
        }
        else {
            alert("Passwords do not match");
        }
    }

    return (
        <div className="auth-page">
            <form action="" onSubmit={handleSubmit} className="auth-container" >
                <h1>Reset Password</h1>

                <label htmlFor="">New Password</label>
                <input type="password" name="password" placeholder='Password' onChange={handleChange} />

                <label htmlFor="">Confirm Password</label>
                <input type="password" name="confirmPassword" placeholder='Password' onChange={handleChange} />

                <button type="submit" onSubmit={handleSubmit}>Reset Password</button>
                <Link to="/login"><button type="submit">cancel</button></Link>
                <p>Remembered your password? <Link to="/login">Login</Link></p>
            </form>
        </div>
    )
}

export default Forgpass