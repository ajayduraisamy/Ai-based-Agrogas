// src/pages/buyer/Profile.jsx
import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

export default function Profile() {
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    number: "",
    address: "",
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;
      try {
        const res = await API.get(`/buyer/profile/${user.id}`, { withCredentials: true });
        setProfile({
          name: res.data.name || "",
          email: res.data.email || "",
          number: res.data.phone || "",
          address: res.data.address || "",
        });
      } catch (err) {
        console.error("Error fetching profile:", err);
        setMessage("Failed to fetch profile.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [user]);

  if (loading || authLoading)
    return <div className="text-center mt-5">Loading profile...</div>;

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Navbar />

      <div className="container my-5">
        <div className="card shadow-sm border-0 rounded-4 p-4 bg-white max-w-3xl mx-auto">
          <h2 className="mb-4 text-dark fw-bold d-flex align-items-center">
            <FaUser className="me-2 text-primary" /> My Profile
          </h2>

          {message && (
            <div className="alert alert-danger text-center">{message}</div>
          )}

          <div className="row g-4">
            {/* Name */}
            <div className="col-md-6">
              <div className="p-3 border rounded-3 bg-white shadow-sm d-flex align-items-center">
                <FaUser className="text-primary me-3" size={24} />
                <div>
                  <p className="text-muted small mb-1">Full Name</p>
                  <p className="mb-0 fw-semibold">{profile.name}</p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="col-md-6">
              <div className="p-3 border rounded-3 bg-white shadow-sm d-flex align-items-center">
                <FaEnvelope className="text-primary me-3" size={24} />
                <div>
                  <p className="text-muted small mb-1">Email</p>
                  <p className="mb-0 fw-semibold">{profile.email}</p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="col-md-6">
              <div className="p-3 border rounded-3 bg-white shadow-sm d-flex align-items-center">
                <FaPhone className="text-primary me-3" size={24} />
                <div>
                  <p className="text-muted small mb-1">Phone</p>
                  <p className="mb-0 fw-semibold">{profile.number}</p>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="col-md-6">
              <div className="p-3 border rounded-3 bg-white shadow-sm d-flex align-items-center">
                <FaMapMarkerAlt className="text-primary me-3" size={24} />
                <div>
                  <p className="text-muted small mb-1">Address</p>
                  <p className="mb-0 fw-semibold">{profile.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white py-4 mt-auto">
        <div className="container text-center">
          <p className="mb-1">&copy; {new Date().getFullYear()} AgroGas. All rights reserved.</p>
        
        </div>
      </footer>
    </div>
  );
}
