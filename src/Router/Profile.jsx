import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Profile.css'

const Profile = () => {
    const user = JSON.parse(localStorage.getItem("userProfile")) || {}

    const [profile, setProfile] = useState({
        name: user.name || "",
        email: user.email || "",
        mobile: user.Mobile || "",
        dob: user.DOB || "",
        address: user.address || "",
        gender: user.gender || "",
        about: user.about || ""
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setProfile({ ...profile, [name]: value })
    }

    const handleSave = () => {
        localStorage.setItem("userProfile", JSON.stringify(profile))
        alert("Profile Updated!")
    }

    return (
        <div id="profile-page">
            <div id="profile-box">
                <h2 id="profile-title">👤 Profile</h2>
                <div className="pf-field">
                    <label>Name</label>
                    <input type="text" name="name" value={profile.name} onChange={handleChange} />
                </div>
                <div className="pf-field">
                    <label>Email</label>
                    <input type="email" name="email" value={profile.email} onChange={handleChange} />
                </div>
                <div className="pf-field">
                    <label>Mobile</label>
                    <input type="number" name="mobile" value={profile.mobile} onChange={handleChange} />
                </div>
                <div className="pf-field">
                    <label>DOB</label>
                    <input type="date" name="dob" value={profile.dob} onChange={handleChange} />
                </div>
                <div className="pf-field">
                    <label>Address</label>
                    <textarea name="about" value={profile.address} onChange={handleChange}></textarea>
                </div>
                <div className="pf-field">
                    <label>Gender</label>
                    <select name="gender" value={profile.gender} onChange={handleChange}>
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                <div className="pf-field">
                    <label>About Me</label>
                    <textarea name="about" value={profile.about} onChange={handleChange}></textarea>
                </div>
                <button id="save-btn" onClick={handleSave}>Save</button>
                <Link to="/"><button id="logout-btn">Logout</button></Link>
            </div>
        </div>
    )
}

export default Profile
