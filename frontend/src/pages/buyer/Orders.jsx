// src/pages/buyer/Orders.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import { FaShoppingBag, FaTimes, FaCheck, FaTruck, FaSeedling } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

export default function BuyerOrders() {
  const { user, loading: authLoading } = useAuth();
const [orders, setOrders] = useState([]);
const [ordersLoading, setOrdersLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  const fetchOrders = async () => {
    try {
      setOrdersLoading(true);
      setError(null);

      // Use logged-in buyer ID
      const buyerId = (user && user.id) || localStorage.getItem("user_id");
      if (!buyerId) {
        setError("Buyer ID not found. Please log in again.");
        setOrdersLoading(false);
        return;
      }

      const res = await API.get(`/buyers/orders/${buyerId}`, { withCredentials: true });
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setError("Failed to load orders. Please try again.");
    } finally {
      setOrdersLoading(false);
    }
  };

  if (user) fetchOrders();
}, [user]);



  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { class: "bg-warning text-dark", icon: <FaCheck className="me-1" />, text: "Pending" },
      confirmed: { class: "bg-info text-white", icon: <FaCheck className="me-1" />, text: "Confirmed" },
      completed: { class: "bg-success text-white", icon: <FaTruck className="me-1" />, text: "Completed" },
      cancelled: { class: "bg-secondary text-white", icon: <FaTimes className="me-1" />, text: "Cancelled" },
      rejected: { class: "bg-danger text-white", icon: <FaTimes className="me-1" />, text: "Rejected" }
    };

    const config = statusConfig[status] || { class: "bg-secondary", icon: null, text: status };
    
    return (
      <span className={`badge ${config.class} d-flex align-items-center`} style={{ width: 'fit-content' }}>
        {config.icon}
        {config.text}
      </span>
    );
  };

  

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <div className="container my-5 flex-grow-1">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="text-success fw-bold">
            <FaShoppingBag className="me-2" />
            My Orders
          </h2>
          <span className="badge bg-success fs-6">
            {orders.length} order{orders.length !== 1 ? 's' : ''}
          </span>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-5">
            <FaShoppingBag className="text-muted" style={{ fontSize: '4rem', opacity: 0.5 }} />
            <h4 className="mt-3 text-muted">No orders yet</h4>
            <p className="text-muted">Your orders will appear here once you place them</p>
            <button 
              className="btn btn-success mt-3"
              onClick={() => navigate("/buyer/dashboard")}
            >
              <FaSeedling className="me-2" />
              Browse Crops
            </button>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-bordered">
              <thead className="table-success">
                <tr>
                  <th>#</th>
                  <th>Farmer</th>
                  <th>Crop</th>
                  <th>Quantity</th>
                  <th>Status</th>
                  <th>Ordered At</th>
                 
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => (
                  <tr key={order.id}>
                    <td>{index + 1}</td>
                    <td>{order.farmer_name || "Unknown Farmer"}</td>
                    <td>{order.crop_type || "Unknown Crop"}</td>
                    <td>{order.quantity} kg</td>
                    <td>{getStatusBadge(order.status)}</td>
                    <td>{new Date(order.created_at).toLocaleString()}</td>
                   
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <footer className="bg-success text-white text-center py-4 mt-5 shadow">
        <p className="mb-0">&copy; {new Date().getFullYear()} AgroGas. All rights reserved.</p>
      </footer>

      <style>{`
        .min-vh-100 {
          min-height: 100vh;
        }
        
        .flex-grow-1 {
          flex-grow: 1;
        }
        
        .table {
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 0 20px rgba(0,0,0,0.1);
        }
        
        .table th {
          border-top: none;
          font-weight: 600;
        }
        
        .badge {
          border-radius: 20px;
          padding: 0.5em 0.8em;
        }
        
        .btn {
          border-radius: 8px;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
}