import React, { useState, useEffect } from "react";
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
    cost: "", 
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  
  const majorCrops = [
    { name: "Wheat", price: 50 },
    { name: "Rice", price: 90 },
    { name: "Maize", price: 125 },
    { name: "Barley", price: 118 },
    { name: "Soybean", price: 40 },
    { name: "Cotton", price: 135 },
    { name: "Sugarcane", price: 190 },
    { name: "Potato", price: 70 },
    { name: "Tomato", price: 85 },
    { name: "Onion", price: 70 },
  ];

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else if (name === "crop_type") {
      const selectedCrop = majorCrops.find((c) => c.name === value);
      setFormData({
        ...formData,
        crop_type: value,
        cost: selectedCrop ? selectedCrop.price * (formData.quantity || 1) : "",
      });
    } else if (name === "quantity") {
      const quantity = value;
      const selectedCrop = majorCrops.find((c) => c.name === formData.crop_type);
      const cost = selectedCrop ? selectedCrop.price * quantity : "";
      setFormData({ ...formData, quantity, cost });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    console.log("Form Data:", formData);
    Object.keys(formData).forEach((key) => {
  // append everything except null or undefined
  if (formData[key] !== null && formData[key] !== undefined) {
    data.append(key, formData[key]);
  }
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
          <h2 className="mb-4 text-center text-success">Add New Crop</h2> 
          <hr />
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

              {/* Crop Type Dropdown */}
              <div className="col-md-6">
                <label className="form-label">Crop Type</label>
                <select
                  className="form-control"
                  name="crop_type"
                  value={formData.crop_type}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Crop</option>
                  {majorCrops.map((crop) => (
                    <option key={crop.name} value={crop.name}>
                      {crop.name}
                    </option>
                  ))}
                </select>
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

              {/* Cost */}
              <div className="col-md-6">
                <label className="form-label">Total Price</label>
                <input
                  type="text"
                  className="form-control"
                  name="cost"
                  value={formData.cost}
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
              <div className="col-md-6">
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
