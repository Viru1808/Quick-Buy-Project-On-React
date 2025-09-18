import React, { useEffect, useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import './Sinup.css'

const Sinup = () => {
    let [state, setState] = useState(

        {
            name: "",
            email: "",
            Mobile: "",
            DOB: "",
            gender: "",
            password: "",
            cofpassword: ""
        })

    let [errors, setErrors] = useState({})

    let [submit, setSubmit] = useState(false)



    let navigate = useNavigate()

    let handleChange = (e) => {
        let { name, value } = e.target
        setState({ ...state, [name]: value })
    }

    useEffect(() => {
        console.log(errors);
        if (Object.keys(errors).length === 0 && submit) {
            console.log(state);
        }
    }, [errors])
    
    let validate = (values) => {
        const errors = {};

        const nameRegex = /^[A-Za-z ]{4,20}$/; // regex to validate name
        if (!values.name) {
            errors.name = "Name is required!";
        }
        else if (!nameRegex.test(values.name)) {
            errors.name = "Name must be letters only and 4-20 characters long";
        }

        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;//regex to validate email
        if (!values.email) {
            errors.email = "Email is required!"
        }
        else if (!regex.test(values.email)) {
            errors.email = "This is not a valid email format!"
        }

        const mobileRegex = /^[6-9]\d{9}$/; // regex to validate mobile number

        if (!values.Mobile) {
            errors.Mobile = "Mobile number is required!";
        }
        else if (!mobileRegex.test(values.Mobile)) {
            errors.Mobile = "Mobile number must be 10 digits and start with 6-9";
        }

        if (!values.DOB) {
            errors.DOB = "DOB is required!"
        }

        if (!values.gender) {
            errors.gender = "select your gender"
        }

        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{4,20}$/;
        // regex to validate password 

        if (!values.password) {
            errors.password = "Password is required!";
        }
        else if (!passwordRegex.test(values.password)) {
            errors.password = "Password must be 4-20 chars, include letters and numbers";
        }

        if (!values.cofpassword) {
            errors.cofpassword = "Confirm your password"
        }
        else if (values.cofpassword !== values.password) {
            errors.cofpassword = "Password does not match"
        }
        return errors;
    }


    let handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate(state);
        setErrors(validationErrors);
        setSubmit(true);

        if (Object.keys(validationErrors).length === 0) {
            const users = JSON.parse(localStorage.getItem("users")) || [];

            const existingUser = users.find(user => user.email === state.email);

            if (existingUser) {
                alert("User already exists! Please login.");
            } else {
                users.push(state);

                localStorage.setItem("users", JSON.stringify(users));

                alert("Signup Successful! Now go to Login page.");
                navigate("/login");
            }
        }
    };

    return (
        <div>
            <div className="signup-container">
                <form action="" onSubmit={handleSubmit}>
                    <h1>Sign Up</h1>
                    <label>Name</label>
                    <input type="text" name="name" placeholder="Enter your Name"  onChange={handleChange} />
                    <p>{errors.name}</p>
                    <label>Email</label>
                    <input type="email" name="email" placeholder="Enter your Mail ID" onChange={handleChange} />
                    <p>{errors.email}</p>
                    <label>mobile-number</label>
                    <input type="number" name="Mobile" placeholder='enter your number' onChange={handleChange} />
                    <p>{errors.Mobile}</p>
                    <label>DOB</label>
                    <input type="date" name="DOB" placeholder='enter your DOB' onChange={handleChange} />
                    <p>{errors.DOB}</p>
                    <label>Gender</label>
                    <select name="gender" onChange={handleChange} >
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                    <p>{errors.gender}</p>
                    <label>Password</label>
                    <input type="password" name="password" placeholder="Enter your Password" onChange={handleChange} />
                    <p>{errors.password}</p>
                    <label>Confirm-Password</label>
                    <input type="password" name="cofpassword" placeholder="Enter your Password" onChange={handleChange} />
                    <p>{errors.cofpassword}</p>
                    <input type="submit" value="submit" />
                    <p>Already have an account? <Link to="/login">Login</Link></p>
                </form>
            </div>
            <Outlet></Outlet>
        </div>
    )
}

export default Sinup