// src/pages/admin/ManageOrders.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import API from "../../services/api"

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  // Fetch all orders
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/orders");
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status
  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await API.put(`/admin/orders/${id}`, { status: newStatus });
      setOrders(
        orders.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
      );
    } catch (err) {
      console.error("Error updating order:", err);
    }
  };

  // Get badge color based on status
  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed': return 'success';
      case 'confirmed': return 'primary';
      case 'pending': return 'warning';
      case 'rejected': return 'danger';
      case 'cancelled': return 'secondary';
      default: return 'info';
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Navbar />
      
      <div className="container my-5 flex-grow-1">
     
        <div className="row justify-content-center mb-4">
          <div className="col-12">
            <div className="card border-0 shadow-lg rounded-4">
              <div className="card-body p-4 text-center bg-gradient" style={{background: 'linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%)'}}>
                <h2 className="mb-2 text-dark fw-bold">📦 Manage Orders</h2>
                <p className="text-dark-50 mb-0">Track and manage all customer orders</p>
              </div>
            </div>
          </div>
        </div>

      
        {loading ? (
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6">
              <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body p-5 text-center">
                  <div className="spinner-border text-primary mb-3" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="text-muted">Loading orders...</p>
                </div>
              </div>
            </div>
          </div>
        ) : orders.length === 0 ? (
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6">
              <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body p-5 text-center">
                  <div className="display-1 text-muted mb-3">📭</div>
                  <h5 className="text-dark mb-2">No Orders Found</h5>
                  <p className="text-muted">There are no orders in the system yet.</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="card border-0 shadow rounded-4 overflow-hidden">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="bg-success text-white">
                    <tr>
                      <th className="ps-4 py-3 fw-semibold bg-primary text-white">ID</th>
                      <th className="py-3 fw-semibold bg-primary text-white">Buyer Name</th>
                      <th className="py-3 fw-semibold bg-primary text-white">Farmer Name</th>
                      <th className="py-3 fw-semibold bg-primary text-white">Crop Name</th>
                      <th className="py-3 fw-semibold bg-primary text-white">Quantity</th>
                      <th className="py-3 fw-semibold bg-primary text-white">Status</th>
                      <th className="pe-4 py-3 fw-semibold text-center bg-primary text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-bottom">
                        <td className="ps-4 py-3 fw-semibold text-primary">{order.id}</td>
                        <td className="py-3">{order.buyer_name}</td>
                        <td className="py-3">{order.farmer_name}</td>
                        <td className="py-3">{order.crop_type}</td>
                        <td className="py-3 fw-semibold">{order.quantity}</td>
                        <td className="py-3">
                          <span className={`badge bg-${getStatusBadge(order.status)} rounded-pill px-3 py-2`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="pe-4 py-3">
                          <select
                            className="form-select form-select-sm shadow-sm"
                            value={order.status}
                            onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                            style={{minWidth: '120px'}}
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="rejected">Rejected</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

  
      <footer className="bg-dark text-white mt-auto">
        <div className="container py-4">
        
          <hr className="my-4 bg-white-50" />
          <div className="text-center">
            <p className="mb-0 text-white-50">&copy; {new Date().getFullYear()} AgriConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}