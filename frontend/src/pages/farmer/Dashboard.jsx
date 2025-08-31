import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import API from "../../services/api";
import 'bootstrap/dist/css/bootstrap.min.css';
export default function FarmerDashboard() {
  const [showModal, setShowModal] = useState(false);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      alert(" Please select an image first");
      return;
    }

    setLoading(true);
    const data = new FormData();
    data.append("image", file);

    try {
      const res = await API.post("/predict", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

     
      alert(
        ` Crop Prediction Done!\nCrop: ${res.data.predicted_label}\nConfidence: ${res.data.confidence.toFixed(
          2
        )}%`
      );

      setShowModal(false);
      setFile(null);
      navigate("/farmer/crops");
    } catch (err) {
      console.error(err);
      alert(" Prediction failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <div className="container my-5 flex-grow-1">
        <h2 className="mb-5 text-center fw-bold text-success display-5 animate__animated animate__fadeInDown">
          Farmer Dashboard
        </h2>

        <div className="row g-4 justify-content-center">
          {/* Add Crop */}
          <div className="col-md-3 col-sm-6">
            <Link to="/farmer/add" className="text-decoration-none">
              <div className="card text-center shadow-lg border-0 dashboard-card bg-gradient bg-success text-white h-100">
                <div className="card-body d-flex flex-column justify-content-center p-4">
                  <i className="bi bi-plus-circle-fill fs-1 mb-3"></i>
                  <h5 className="card-title fs-4 fw-bold">Add Crop</h5>
                  <p className="card-text">Add a new crop to your list</p>
                </div>
              </div>
            </Link>
          </div>

          {/* My Crops */}
          <div className="col-md-3 col-sm-6">
            <Link to="/farmer/crops" className="text-decoration-none">
              <div className="card text-center shadow-lg border-0 dashboard-card bg-gradient bg-warning text-dark h-100">
                <div className="card-body d-flex flex-column justify-content-center p-4">
                  <i className="bi bi-basket-fill fs-1 mb-3"></i>
                  <h5 className="card-title fs-4 fw-bold">My Crops</h5>
                  <p className="card-text">View, edit or delete your crops</p>
                </div>
              </div>
            </Link>
          </div>

          {/* Orders */}
          <div className="col-md-3 col-sm-6">
            <Link to="/farmer/orders" className="text-decoration-none">
              <div className="card text-center shadow-lg border-0 dashboard-card bg-gradient bg-primary text-white h-100">
                <div className="card-body d-flex flex-column justify-content-center p-4">
                  <i className="bi bi-cart-check-fill fs-1 mb-3"></i>
                  <h5 className="card-title fs-4 fw-bold">Orders</h5>
                  <p className="card-text">Check orders for your crops</p>
                </div>
              </div>
            </Link>
          </div>

          {/* Profile */}
          <div className="col-md-3 col-sm-6">
            <Link to="/farmer/profile" className="text-decoration-none">
              <div className="card text-center shadow-lg border-0 dashboard-card bg-gradient bg-danger text-white h-100">
                <div className="card-body d-flex flex-column justify-content-center p-4">
                  <i className="bi bi-person-circle fs-1 mb-3"></i>
                  <h5 className="card-title fs-4 fw-bold">Profile</h5>
                  <p className="card-text">Your profile information</p>
                </div>
              </div>
            </Link>
          </div>

          {/* ML Upload */}
          <div className="col-md-3 col-sm-6">
           
            <button
              onClick={() => setShowModal(true)}
              className="premium-btn w-100 h-100 py-4 fs-5"
            >
              <i className="bi bi-cpu-fill fs-1 mb-2"></i>
              <br />
              ML Upload
            </button>
          </div>
        </div>
      </div>

      {/* Modal for ML Upload */}
      {showModal && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-4">
              <h5 className="modal-title mb-3">Upload Crop Image</h5>
              <form onSubmit={handleUpload}>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control mb-3"
                  onChange={handleFileChange}
                />
                <div className="d-flex justify-content-end">
                  <button
                    type="button"
                    className="btn btn-secondary me-2"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-success" disabled={loading}>
                    {loading ? "Predicting..." : "Submit"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-success text-white text-center py-4 mt-5 shadow">
        <p className="mb-0">
          &copy; {new Date().getFullYear()} AgroGas. All rights reserved.
        </p>
      </footer>

    
      <style>{`
        .dashboard-card {
          transition: all 0.3s ease-in-out;
          border-radius: 15px;
          overflow: hidden;
        }
        
        .dashboard-card:hover {
          transform: translateY(-10px) scale(1.03);
          box-shadow: 0 15px 30px rgba(0,0,0,0.2) !important;
        }

        .bg-gradient {
          background: linear-gradient(135deg, var(--bs-success) 0%, #2e8b57 100%) !important;
        }
        
        .bg-warning.bg-gradient {
          background: linear-gradient(135deg, var(--bs-warning) 0%, #ffaa00 100%) !important;
        }
        
        .bg-primary.bg-gradient {
          background: linear-gradient(135deg, var(--bs-primary) 0%, #1e6dea 100%) !important;
        }
        
        .bg-danger.bg-gradient {
          background: linear-gradient(135deg, var(--bs-danger) 0%, #c82333 100%) !important;
        }

        .premium-btn {
          border: none;
          border-radius: 15px;
          background: linear-gradient(135deg, #6b73ff 0%, #00c4ff 100%);
          color: white;
          font-weight: 600;
          box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          cursor: pointer;
          overflow: hidden;
        }

        .premium-btn i {
          transition: all 0.3s ease;
        }

        .premium-btn:hover {
          background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
          transform: translateY(-5px);
          box-shadow: 0 12px 25px rgba(0, 0, 0, 0.2);
        }

        .premium-btn:hover i {
          transform: scale(1.2) rotate(-15deg);
        }

        .premium-btn:active {
          transform: translateY(-1px) scale(0.98);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  );
}