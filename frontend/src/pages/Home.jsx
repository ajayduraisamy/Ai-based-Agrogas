// D:\AgroGas\frontend\src\pages\Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaUser, FaSignInAlt, FaUserPlus } from "react-icons/fa";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Home() {
  return (
    <div className="d-flex flex-column min-vh-100">

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-success shadow">
        <div className="container">
          <Link className="navbar-brand text-white fw-bold fs-2" to="/">AI-Powered AgroGas</Link>
          <div className="ms-auto">
            <Link to="/login" className="btn btn-light me-2">
              <FaSignInAlt className="me-1" /> Login
            </Link>
            <Link to="/register" className="btn btn-warning">
              <FaUserPlus className="me-1" /> Register
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        className="text-center text-white d-flex align-items-center justify-content-center flex-grow-1" 
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1350&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="bg-dark bg-opacity-50 p-5 rounded shadow-lg">
          <h1 className="display-4 fw-bold">Welcome to AgroGas</h1>
         
          <div className="mt-4">
            <Link to="/login" className="btn btn-light btn-lg me-2">
              <FaSignInAlt className="me-1" /> Login
            </Link>
            <Link to="/register" className="btn btn-warning btn-lg">
              <FaUserPlus className="me-1" /> Register
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-success text-white text-center py-4 mt-auto">
        <p className="mb-0">&copy; {new Date().getFullYear()} AgroGas. All rights reserved.</p>
      </footer>

    </div>
  );
}
