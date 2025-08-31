// src/pages/buyer/CropList.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
export default function CropList() {
  const [crops, setCrops] = useState([]);
  const token = localStorage.getItem("token");

  const fetchCrops = async () => {
    try {
      const res = await API.get("/buyers/crops", {
        headers: { Authorization: token },
      });
      setCrops(res.data);
    } catch (err) {
      console.error("Error fetching crops:", err);
    }
  };

  useEffect(() => {
    fetchCrops();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="mb-4">🛒 All Available Crops</h2>
      {crops.length === 0 ? (
        <p>No crops available at the moment.</p>
      ) : (
        <div className="row">
          {crops.map((crop) => (
            <div key={crop.id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm">
                {crop.image && (
                  <img
                    src={`http://localhost:5000/${crop.image}`}
                    className="card-img-top"
                    alt={crop.name}
                  />
                )}
                <div className="card-body">
                  <h5 className="card-title">{crop.name}</h5>
                  <p className="card-text">
                    <strong>Type:</strong> {crop.crop_type} <br />
                    <strong>Quantity:</strong> {crop.quantity} <br />
                    <strong>Moisture:</strong> {crop.moisture_content}% <br />
                    <strong>Water Level:</strong> {crop.water_level}
                  </p>
                  <Link
                    to={`/buyer/order/${crop.id}`}
                    className="btn btn-primary"
                  >
                    Place Order
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
