// src/pages/farmer/Profile.jsx
import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { useAuth } from "../../context/AuthContext";
import API from "../../services/api"; // your axios instance

import 'bootstrap/dist/css/bootstrap.min.css';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

export default function FarmerProfile() {
  const { user } = useAuth(); // get logged-in user
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  const fetchProfile = async () => {
    if (!user) return; // wait until user is loaded

    try {
      const res = await API.get(`/farmers/${user.id}`);
      console.log("Profile Data:", res.data);
      setProfile(res.data);
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchProfile();
}, [user]);

  if (loading) return <div className="text-center mt-5">Loading...</div>;
  if (!profile) return <div className="text-center mt-5 text-danger">Profile not found.</div>;

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Navbar />

      <div className="container flex-grow-1 py-5">
        <h1 className="text-success fw-bold mb-4 text-center">My Profile</h1>

        <div className="card shadow-lg border-0 rounded-4 mx-auto p-4" style={{ maxWidth: "600px", background: "linear-gradient(to bottom, #ffffff, #e6f5e6)" }}>
          <div className="text-center mb-4">
            <FaUser size={80} className="text-success mb-2" />
            <h3 className="fw-bold">{profile.name}</h3>
            <p className="text-muted">{profile.role.toUpperCase()}</p>
          </div>

          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <FaEnvelope className="me-2 text-success" />
              <strong>Email:</strong> {profile.email}
            </li>
            <li className="list-group-item">
              <FaPhone className="me-2 text-success" />
              <strong>Phone:</strong> {profile.phone}
            </li>
            <li className="list-group-item">
              <FaMapMarkerAlt className="me-2 text-success" />
              <strong>Address:</strong> {profile.address}
            </li>
            <li className="list-group-item">
              <strong>Aadhar:</strong> {profile.aadhar}
            </li>
          </ul>
        </div>
      </div>

      <footer className="bg-success text-white text-center py-4 mt-auto shadow">
        <p className="mb-0">&copy; {new Date().getFullYear()} AgroGas. All rights reserved.</p>
      </footer>
    </div>
  );
}
