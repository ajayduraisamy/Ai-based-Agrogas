// src/pages/farmer/AddCrop.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import Navbar from "../../components/Navbar";

export default function AddCrop() {
  const [formData, setFormData] = useState({
    name: "",
    crop_type: "",
    quantity: "",
    moisture_content: "",
    water_level: "",
    phone_number: "",
    address: "",
    humidity: "",
    image: null,
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (formData[key]) data.append(key, formData[key]);
    });

    try {
      const token = localStorage.getItem("token");
      const res = await API.post("/farmers/add", data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: token ? `Bearer ${token}` : "",
        },
      });
      alert(res.data.message);
      navigate("/farmer/dashboard");
    } catch (err) {
      console.error(err);
      alert("Failed to add crop. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-5">
        <div className="card shadow-lg p-4">
          <h2 className="mb-4 text-center text-success">Add New Crop</h2> <hr></hr>
          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <div className="row g-3">
              {/* Farmer Name */}
              <div className="col-md-6">
                <label className="form-label">Farmer Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Phone Number */}
              <div className="col-md-6">
                <label className="form-label">Phone Number</label>
                <input
                  type="text"
                  className="form-control"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Crop Type */}
              <div className="col-md-6">
                <label className="form-label">Crop Type</label>
                <input
                  type="text"
                  className="form-control"
                  name="crop_type"
                  value={formData.crop_type}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Quantity */}
              <div className="col-md-6">
                <label className="form-label">Quantity</label>
                <input
                  type="number"
                  className="form-control"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Moisture Content */}
              <div className="col-md-6">
                <label className="form-label">Moisture Content (%)</label>
                <input
                  type="text"
                  className="form-control"
                  name="moisture_content"
                  value={formData.moisture_content}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Water Level */}
              <div className="col-md-6">
                <label className="form-label">Water Level</label>
                <input
                  type="text"
                  className="form-control"
                  name="water_level"
                  value={formData.water_level}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Humidity */}
              <div className="col-md-6">
                <label className="form-label">Humidity (%)</label>
                <input
                  type="text"
                  className="form-control"
                  name="humidity"
                  value={formData.humidity}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Address */}
              <div className="col-md-6">
                <label className="form-label">Address</label>
                <input
                  type="text"
                  className="form-control"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Image */}
              <div className="col-12">
                <label className="form-label">Crop Image</label>
                <input
                  type="file"
                  className="form-control"
                  name="image"
                  onChange={handleChange}
                  accept="image/*"
                />
              </div>
            </div>

            <div className="mt-4 text-center">
              <button
                type="submit"
                className="btn btn-success btn-lg px-5"
                disabled={loading}
              >
                {loading ? "Adding..." : "Add Crop"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
