import React from "react";
import "./Profile.css";

export default function Profile() {
  return (
    <div className="profile-page">

      {/* SIDEBAR */}
      <div className="profile-sidebar">
        <div className="profile-user">
          <img src="/images/user.jpg" alt="user" />
          <h3>Ganesh Bhalekar</h3>
          <p>ganesh@email.com</p>
        </div>

        <ul className="profile-menu">
          <li className="active">My Profile</li>
          <li>Orders</li>
          <li>Wishlist</li>
          <li>Addresses</li>
          <li>Logout</li>
        </ul>
      </div>

      {/* MAIN CONTENT */}
      <div className="profile-content">

        <h2>My Profile</h2>

        <div className="profile-card">

          <div className="form-row">
            <label>Full Name</label>
            <input type="text" value="Ganesh Bhalekar" />
          </div>

          <div className="form-row">
            <label>Email</label>
            <input type="email" value="ganesh@email.com" />
          </div>

          <div className="form-row">
            <label>Phone</label>
            <input type="text" value="+91 9876543210" />
          </div>

          <div className="form-row">
            <label>Address</label>
            <textarea> Mumbai, India </textarea>
          </div>

          <button className="save-btn">Save Changes</button>

        </div>

      </div>

    </div>
  );
}