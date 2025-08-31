import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaUser, FaHome, FaShoppingCart, FaSeedling, FaUsers, FaSignOutAlt } from "react-icons/fa";
import 'bootstrap/dist/css/bootstrap.min.css';
import './Navbar.css'; // Optional: for custom hover animations

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();          // Clear user from context and localStorage
    navigate("/login"); // Redirect to login page
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow-sm">
      <div className="container">
        {/* Brand */}
        <h4 className="navbar-brand fw-bold fs-3 navbar-gradient">
          AI-Powered AgroGas
        </h4>

        {/* Mobile toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">

           

            {/* Admin Links */}
            {user?.role === "admin" && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link nav-link-animated" to="/admin/dashboard">
                    <FaUsers className="me-1" /> Dashboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link nav-link-animated" to="/admin/farmers">
                    <FaSeedling className="me-1" /> Farmers
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link nav-link-animated" to="/admin/buyers">
                    <FaShoppingCart className="me-1" /> Buyers
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link nav-link-animated" to="/admin/orders">
                    <FaShoppingCart className="me-1" /> Orders
                  </NavLink>
                </li>
              </>
            )}

            {/* Farmer Links */}
            {user?.role === "farmer" && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link nav-link-animated" to="/farmer/dashboard">
                    <FaSeedling className="me-1" /> Dashboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link nav-link-animated" to="/farmer/add">
                    <FaSeedling className="me-1" /> Add Crop
                  </NavLink>
                </li>
                 <li className="nav-item">
                  <NavLink className="nav-link nav-link-animated" to="/farmer/crops">
                    <FaSeedling className="me-1" /> Crop List
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link nav-link-animated" to="/farmer/orders">
                    <FaShoppingCart className="me-1" /> Orders
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link nav-link-animated" to="/farmer/profile">
                    <FaUser className="me-1" /> Profile
                  </NavLink>
                </li>
              </>
            )}

            {/* Buyer Links */}
            {user?.role === "buyer" && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link nav-link-animated" to="/buyer/dashboard">
                    <FaShoppingCart className="me-1" /> Dashboard
                  </NavLink>
                </li>
               
                <li className="nav-item">
                  <NavLink className="nav-link nav-link-animated" to="/buyer/orders">
                    <FaShoppingCart className="me-1" /> Orders
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link nav-link-animated" to="/buyer/profile">
                    <FaUser className="me-1" /> Profile
                  </NavLink>
                </li>
              </>
            )}

            {/* Logout Button */}
            {user && (
              <li className="nav-item">
                <button
                  className="btn btn-outline-light ms-2 btn-animated"
                  onClick={handleLogout}
                >
                  <FaSignOutAlt className="me-1" /> Logout
                </button>
              </li>
            )}

            {/* Login/Register for guests */}
            {!user && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link nav-link-animated" to="/login">Login</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link nav-link-animated" to="/register">Register</NavLink>
                </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
}
