// src/pages/admin/ManageFarmers.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import API from "../../services/api"

export default function ManageFarmers() {
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  // Fetch all farmers
  const fetchFarmers = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/farmers");
      setFarmers(res.data);
    } catch (err) {
      console.error("Error fetching farmers:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFarmers();
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'linear-gradient(135deg, #e6f7ee 0%, #c1e1d2 100%)'
    }}>
      <Navbar />
      <div className="container mt-5" style={{ flex: '1' }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '2rem',
          padding: '1.5rem',
          background: 'white',
          borderRadius: '15px',
          boxShadow: '0 5px 15px rgba(0, 0, 0, 0.08)'
        }}>
          <h2 style={{ color: '#27ae60', fontWeight: '700', marginBottom: '0.5rem' }}> Manage Farmers</h2>
          <p style={{ color: '#7f8c8d', marginBottom: '0' }}>View and manage all registered farmers</p>
        </div>
        
        {loading ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '3rem',
            background: 'white',
            borderRadius: '15px',
            boxShadow: '0 5px 15px rgba(0, 0, 0, 0.08)'
          }}>
            <div className="spinner-border text-success" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2">Loading farmers...</p>
          </div>
        ) : farmers.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            background: 'white',
            borderRadius: '15px',
            boxShadow: '0 5px 15px rgba(0, 0, 0, 0.08)'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📝</div>
            <h4>No farmers found</h4>
            <p>There are no farmers registered in the system yet.</p>
          </div>
        ) : (
          <div style={{
            background: 'white',
            borderRadius: '15px',
            overflow: 'hidden',
            boxShadow: '0 5px 15px rgba(0, 0, 0, 0.08)'
          }}>
            <div className="table-responsive">
              <table className="table" style={{ marginBottom: '0' }}>
                <thead>
                  <tr style={{
                    background: 'linear-gradient(135deg, #27ae60 0%, #219653 100%)',
                    color: 'white'
                  }}>
                    <th style={{ padding: '1rem', border: 'none', fontWeight: '600', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px',background: 'linear-gradient(135deg, #27ae60 0%, #219653 100%)', color: 'white' }}>ID</th>
                    <th style={{ padding: '1rem', border: 'none', fontWeight: '600', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px',background: 'linear-gradient(135deg, #27ae60 0%, #219653 100%)', color: 'white' }}>Name</th>
                    <th style={{ padding: '1rem', border: 'none', fontWeight: '600', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px',background: 'linear-gradient(135deg, #27ae60 0%, #219653 100%)', color: 'white' }}>Email</th>
                    <th style={{ padding: '1rem', border: 'none', fontWeight: '600', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px',background: 'linear-gradient(135deg, #27ae60 0%, #219653 100%)' , color: 'white'}}>Phone</th>
                    <th style={{ padding: '1rem', border: 'none', fontWeight: '600', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px',background: 'linear-gradient(135deg, #27ae60 0%, #219653 100%)', color: 'white' }}>Aadhar</th>
                    <th style={{ padding: '1rem', border: 'none', fontWeight: '600', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px',background: 'linear-gradient(135deg, #27ae60 0%, #219653 100%)', color: 'white' }}>Address</th>
                  </tr>
                </thead>
                <tbody>
                  {farmers.map((farmer) => (
                    <tr key={farmer.id} style={{
                      transition: 'all 0.3s ease'
                    }}>
                      <td style={{ 
                        padding: '1rem', 
                        verticalAlign: 'middle', 
                        borderColor: '#f1f2f6',
                        fontWeight: '600',
                        color: 'black'
                      }}>{farmer.id}</td>
                      <td style={{ 
                        padding: '1rem', 
                        verticalAlign: 'middle', 
                        borderColor: '#f1f2f6',
                        fontWeight: '700',
                        color: '#2c3e50'
                      }}>{farmer.name}</td>
                      <td style={{ 
                        padding: '1rem', 
                        verticalAlign: 'middle', 
                        borderColor: '#f1f2f6',
                        color: 'black'
                      }}>{farmer.email}</td>
                      <td style={{ 
                        padding: '1rem', 
                        verticalAlign: 'middle', 
                        borderColor: '#f1f2f6',
                        color: 'black'
                      }}>{farmer.number}</td>
                      <td style={{ 
                        padding: '1rem', 
                        verticalAlign: 'middle', 
                        borderColor: '#f1f2f6',
                        color: 'black'
                      }}>{farmer.aadhar_id}</td>
                      <td style={{ 
                        padding: '1rem', 
                        verticalAlign: 'middle', 
                        borderColor: '#f1f2f6',
                        color: 'black'
                      }}>{farmer.address}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <footer style={{
        marginTop: 'auto',
        background: 'linear-gradient(135deg, #219653 0%, #1e8449 100%)',
        color: 'white',
        padding: '2rem 0 1rem'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          
        </div>
          <div style={{
            textAlign: 'center',
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          color: 'white',
            fontWeight:'bold',
            fontSize: '1.0rem'
          }}>
            <p>&copy; {new Date().getFullYear()} AgroConnect. All rights reserved.</p>
          
        </div>
      </footer>

      
      <script dangerouslySetInnerHTML={{
        __html: `
          document.addEventListener('DOMContentLoaded', function() {
            const tableRows = document.querySelectorAll('tbody tr');
            tableRows.forEach(row => {
              row.addEventListener('mouseenter', function() {
                this.style.backgroundColor = '#f8f9fa';
                this.style.transform = 'translateY(-2px)';
                this.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.05)';
              });
              row.addEventListener('mouseleave', function() {
                this.style.backgroundColor = '';
                this.style.transform = '';
                this.style.boxShadow = '';
              });
            });
          });
        `
      }} />
    </div>
  );
}