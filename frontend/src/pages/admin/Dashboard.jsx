// src/pages/admin/Dashboard.jsx
import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import API from "../../services/api";
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaUsers, FaSeedling, FaShoppingCart } from "react-icons/fa";

export default function AdminDashboard() {
  const [totals, setTotals] = useState({ farmers: 0, buyers: 0, orders: 0 });

  const fetchTotals = async () => {
    try {
      const [farmersRes, buyersRes, ordersRes] = await Promise.all([
        API.get("/admin/farmers"),
        API.get("/admin/buyers"),
        API.get("/admin/orders"),
        
      ]);

      setTotals({
        farmers: farmersRes.data.length,
        buyers: buyersRes.data.length,
        orders: ordersRes.data.length
      });
    } catch (error) {
      console.error("Error fetching totals:", error);
      // Optional: handle 401 by redirecting to login
      if (error.response?.status === 401) {
        window.location.href = "/login";
      }
    }
  };

  useEffect(() => {
    fetchTotals();
  }, []);

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="container flex-grow-1 py-5">
        <h1 className="text-success fw-bold mb-4 text-center">Admin Dashboard</h1>

        <div className="row g-4">
          {/* Total Farmers Card */}
          <div className="col-md-4">
            <div className="card shadow-lg border-0 rounded-4 text-center p-4" style={{ background: "linear-gradient(to bottom, #ffffff, #e6f5e6)" }}>
              <FaSeedling className="text-success mb-2" size={50} />
              <h5 className="fw-bold">Total Farmers</h5>
              <p className="text-muted fs-5">{totals.farmers}</p>
            </div>
          </div>

          {/* Total Buyers Card */}
          <div className="col-md-4">
            <div className="card shadow-lg border-0 rounded-4 text-center p-4" style={{ background: "linear-gradient(to bottom, #ffffff, #e6f5e6)" }}>
              <FaUsers className="text-success mb-2" size={50} />
              <h5 className="fw-bold">Total Buyers</h5>
              <p className="text-muted fs-5">{totals.buyers}</p>
            </div>
          </div>

          {/* Total Orders Card */}
          <div className="col-md-4">
            <div className="card shadow-lg border-0 rounded-4 text-center p-4" style={{ background: "linear-gradient(to bottom, #ffffff, #e6f5e6)" }}>
              <FaShoppingCart className="text-success mb-2" size={50} />
              <h5 className="fw-bold">Total Orders</h5>
              <p className="text-muted fs-5">{totals.orders}</p>
            </div>
          </div>
        </div>

        {/* Additional Admin Actions */}
        <div className="mt-5 text-center">
          <h4 className="fw-bold text-success mb-3">Admin Actions</h4>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <button className="btn btn-success btn-lg rounded-4">Manage Farmers</button>
            <button className="btn btn-success btn-lg rounded-4">Manage Buyers</button>
            <button className="btn btn-success btn-lg rounded-4">Manage Orders</button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-success text-white text-center py-4 mt-auto shadow">
        <p className="mb-0">&copy; {new Date().getFullYear()} AgroGas. All rights reserved.</p>
      </footer>
    </div>
  );
}
