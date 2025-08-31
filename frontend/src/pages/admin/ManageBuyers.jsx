// src/pages/admin/ManageBuyers.jsx
import React, { useEffect, useState } from "react";

import Navbar from "../../components/Navbar";
import API from "../../services/api"
import "./ManageBuyers.css"; 

export default function ManageBuyers() {
  const [buyers, setBuyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");


  const fetchBuyers = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/buyers");
      setBuyers(res.data);
    } catch (err) {
      console.error("Error fetching buyers:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBuyers();
  }, []);

  return (
    <div className="manage-buyers-page">
      <Navbar />
      <div className="container mt-5">
        <div className="section-header">
          <h2>🛒 Manage Buyers</h2>
          <p>View and manage all registered buyers</p>
        </div>
        
        {loading ? (
          <div className="loading-container">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2">Loading buyers...</p>
          </div>
        ) : buyers.length === 0 ? (
          <div className="no-buyers">
            <div className="no-buyers-icon">📝</div>
            <h4>No buyers found</h4>
            <p>There are no buyers registered in the system yet.</p>
          </div>
        ) : (
          <div className="table-container">
            <div className="table-responsive">
              <table className="table buyers-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                        <th>Adhar</th>
                        <th>Address</th>
                  </tr>
                </thead>
                <tbody>
                  {buyers.map((buyer) => (
                    <tr key={buyer.id} className="buyer-row">
                      <td className="buyer-id">{buyer.id}</td>
                      <td className="buyer-name">{buyer.name}</td>
                      <td className="buyer-email">{buyer.email}</td>
                      <td className="buyer-phone">{buyer.number || 'N/A'}</td>
                      <td className="buyer-adhar">{buyer.aadhar_id || 'N/A'}</td>
                      <td className="buyer-address">{buyer.address || 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <footer className="buyers-footer">
        <div className="container">
          
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} AgroGas. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}