// src/pages/farmer/EditCrop.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import { FaSeedling, FaArrowLeft } from "react-icons/fa";

export default function EditCrop() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [crop, setCrop] = useState({
    name: "",
    crop_type: "",
    quantity: "",
    moisture_content: "",
    water_level: "",
    image: null,
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Fetch crop details on mount
  useEffect(() => {
    const fetchCrop = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/farmers/crop/${id}`);
        const data = res.data;
        
        setCrop({
          name: data.name || "",
          crop_type: data.crop_type || "",
          quantity: data.quantity || "",
          moisture_content: data.moisture_content || "",
          water_level: data.water_level || "",
          image: null,
        });
        
        // Fix for preview image
        if (data.image) {
          const imageUrl = data.image.startsWith('http') 
            ? data.image 
            : `http://localhost:5000/${data.image.replace(/\\/g, '/')}`;
          setPreview(imageUrl);
        }
      } catch (err) {
        console.error("Error fetching crop:", err);
        setError("Failed to load crop details");
      } finally {
        setLoading(false);
      }
    };

    fetchCrop();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image" && files && files[0]) {
      const file = files[0];
      setCrop({ ...crop, [name]: file });
      setPreview(URL.createObjectURL(file));
    } else {
      setCrop({ ...crop, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const formData = new FormData();
      Object.keys(crop).forEach((key) => {
        if (crop[key] !== null && crop[key] !== undefined) {
          formData.append(key, crop[key]);
        }
      });

      await API.put(`/farmers/edit/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      alert("Crop updated successfully!");
      navigate("/farmer/crops");
    } catch (err) {
      console.error("Error updating crop:", err);
      setError("Failed to update crop. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <div className="container my-5 flex-grow-1">
        <button 
          onClick={() => navigate(-1)} 
          className="btn btn-outline-secondary mb-4"
        >
          <FaArrowLeft className="me-2" />
          Back
        </button>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow border-0">
              <div className="card-header bg-success text-white py-3">
                <h3 className="mb-0">
                  <FaSeedling className="me-2" />
                  Edit Crop
                </h3>
              </div>
              <div className="card-body p-4">
                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold"> Name</label>
                    <input
                      type="text"
                      name="name"
                      value={crop.name}
                      onChange={handleChange}
                      className="form-control form-control-lg"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Crop Type</label>
                    <input
                      type="text"
                      name="crop_type"
                      value={crop.crop_type}
                      onChange={handleChange}
                      className="form-control form-control-lg"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Quantity</label>
                    <input
                      type="number"
                      name="quantity"
                      value={crop.quantity}
                      onChange={handleChange}
                      className="form-control form-control-lg"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Moisture Content</label>
                    <input
                      type="text"
                      name="moisture_content"
                      value={crop.moisture_content}
                      onChange={handleChange}
                      className="form-control form-control-lg"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Water Level</label>
                    <input
                      type="text"
                      name="water_level"
                      value={crop.water_level}
                      onChange={handleChange}
                      className="form-control form-control-lg"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Crop Image</label>
                    <input
                      type="file"
                      name="image"
                      onChange={handleChange}
                      className="form-control form-control-lg"
                      accept="image/*"
                    />
                  </div>

                  {preview && (
                    <div className="mb-4">
                      <p className="fw-semibold">Image Preview</p>
                      <div className="border rounded p-2 d-inline-block">
                        <img
                          src={preview}
                          alt="Crop Preview"
                          className="img-fluid rounded"
                          style={{ maxHeight: "250px", maxWidth: "100%" }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-success btn-lg py-2"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Updating...
                        </>
                      ) : (
                        "Update Crop"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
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
        
        .card {
          border-radius: 15px;
        }
        
        .form-control {
          border-radius: 8px;
          border: 1px solid #ced4da;
          transition: all 0.3s ease;
        }
        
        .form-control:focus {
          border-color: #198754;
          box-shadow: 0 0 0 0.25rem rgba(25, 135, 84, 0.25);
        }
        
        .btn {
          border-radius: 8px;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
}