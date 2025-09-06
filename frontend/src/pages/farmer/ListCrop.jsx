// src/pages/farmer/ListCrop.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import API from "../../services/api";
import Navbar from "../../components/Navbar";
import { FaEdit, FaTrash, FaPlusCircle, FaSeedling, FaTint, FaWeight, FaImage, FaWallet } from "react-icons/fa";

export default function FarmerListCrop() {
  const token = localStorage.getItem("token");
  const { user, loading } = useAuth();
  const [crops, setCrops] = useState([]);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch crops once user is loaded
  useEffect(() => {
    if (loading || !user) return;

    const fetchCrops = async () => {
      try {
        const res = await API.get(`/farmer/crops`);
        setCrops(res.data);
      } catch (err) {
        console.error("Error fetching crops:", err);
      }
    };

    fetchCrops();
  }, [user, loading]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this crop?")) return;

    try {
      setIsDeleting(true);
      await API.delete(`/farmer/delete/${id}`);
      setCrops(crops.filter((crop) => crop.id !== id));
    } catch (err) {
      console.error(err);
    } finally {
      setIsDeleting(false);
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
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="text-success fw-bold">
            <FaSeedling className="me-2" />
            Your Crops
          </h2>
          <Link to="/farmer/add" className="btn btn-success btn-lg">
            <FaPlusCircle className="me-2" />
            Add New Crop
          </Link>
        </div>

        {crops.length === 0 ? (
          <div className="text-center py-5">
            <div className="py-5">
              <FaSeedling className="text-muted" style={{ fontSize: '4rem', opacity: 0.5 }} />
              <h4 className="mt-3 text-muted">No crops found</h4>
              <p className="text-muted">Get started by adding your first crop</p>
              <Link to="/farmer/add" className="btn btn-success mt-2">
                <FaPlusCircle className="me-2" />
                Add Your First Crop
              </Link>
            </div>
          </div>
        ) : (
          <div className="row">
            {crops.map((crop, index) => (
              <div key={crop.id} className="col-md-6 col-lg-4 mb-4">
                <div className="card h-100 shadow-sm border-0">
                  <div className="card-img-top crop-image-container">
                    {crop.image ? (
                      <img
                        src={`http://localhost:5000/${crop.image}`}
                        alt={crop.name}
                        className="crop-image"
                      />
                    ) : (
                      <div className="crop-image-placeholder d-flex align-items-center justify-content-center">
                        <FaImage className="text-muted" size={48} />
                      </div>
                    )}
                  </div>
                  <div className="card-body">
                    <h5 className="card-title text-success">{crop.name}</h5>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="badge bg-info text-dark">{crop.crop_type}</span>
                      <span className="text-muted">#{index + 1}</span>
                    </div>
                    
                    <div className="crop-details">
                      <div className="d-flex justify-content-between py-2 border-bottom">
                        <span><FaWallet className="me-2 text-secondary" />Cost</span>
                        <span className="fw-semibold">{crop.cost}</span>
                      </div>
                      <div className="d-flex justify-content-between py-2 border-bottom">
                        <span><FaWeight className="me-2 text-secondary" />Quantity</span>
                        <span className="fw-semibold">{crop.quantity} kg</span>
                      </div>
                      <div className="d-flex justify-content-between py-2 border-bottom">
                        <span><FaTint className="me-2 text-primary" />Moisture</span>
                        <span className="fw-semibold">{crop.moisture_content}%</span>
                      </div>
                      <div className="d-flex justify-content-between py-2">
                        <span><FaTint className="me-2 text-info" />Water Level</span>
                        <span className="fw-semibold">{crop.water_level}</span>
                      </div>
                    </div>
                  </div>
                  <div className="card-footer bg-white border-0 pt-0">
                    <div className="d-flex justify-content-between">
                      <Link
                        to={`/farmer/edit/${crop.id}`}
                        className="btn btn-outline-primary btn-sm"
                      >
                        <FaEdit className="me-1" />
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(crop.id)}
                        className="btn btn-outline-danger btn-sm"
                        disabled={isDeleting}
                      >
                        {isDeleting ? (
                          <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                        ) : (
                          <FaTrash className="me-1" />
                        )}
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <footer className="bg-success text-white text-center py-4 mt-5 shadow">
        <p className="mb-0">&copy; {new Date().getFullYear()} AgroGas. All rights reserved.</p>
      </footer>

      <style>{`
        .crop-image-container {
          height: 200px;
          overflow: hidden;
        }
        
        .crop-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        
        .card:hover .crop-image {
          transform: scale(1.05);
        }
        
        .crop-image-placeholder {
          height: 200px;
          background-color: #f8f9fa;
        }
        
        .crop-details {
          background-color: #f8f9fa;
          border-radius: 8px;
          padding: 12px;
          margin-top: 15px;
        }
        
        .card {
          transition: all 0.3s ease;
          border-radius: 12px;
        }
        
        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1) !important;
        }
        
        .min-vh-100 {
          min-height: 100vh;
        }
        
        .flex-grow-1 {
          flex-grow: 1;
        }
      `}</style>
    </div>
  );
}