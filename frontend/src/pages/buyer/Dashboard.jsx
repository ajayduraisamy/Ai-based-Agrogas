// src/pages/buyer/Dashboard.jsx
import { useEffect, useState } from "react";
import { FaPhone, FaSeedling, FaShoppingCart, FaUser, FaUsers, FaWeight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { useAuth } from "../../context/AuthContext";
import API from "../../services/api";

export default function BuyerDashboard() {
  const [crops, setCrops] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  const fetchCrops = async () => {
    try {
      const res = await API.get("/buyers/crops");
      console.log("Available crops:", res.data);
      setCrops(res.data);
    } catch (err) {
      console.error("Error fetching crops:", err);
    }
  };

  useEffect(() => {
    fetchCrops();
  }, []);

  

  const handleUserCount = async (crop) => {
    try {
      const users = await fetchUsersForCrop(crop.id);
      setModalData({ crop, users });
      setModalOpen(true);
    } catch (err) {
      console.error("Error loading user data:", err);
      setModalData({ crop, users: [] });
      setModalOpen(true);
    }
  };

 const handleOrder = async (crop) => {
  try {
    if (!user || !user.id) {
      alert("Please login to place an order");
      navigate("/login");
      return;
    }

    // Show confirmation dialog
    const confirmOrder = window.confirm(
      `Are you sure you want to buy 1 unit of ${crop.crop_type} for ${crop.cost}?`
    );
    if (!confirmOrder) return;

    const orderData = {
      buyer_id: user.id,
      farmer_id: crop.farmer_id,
      crop_id: crop.id,
      quantity: 1,
    };

    console.log("Placing order with data:", orderData);

    const res = await API.post("/buyers/order", orderData, {
      headers: { "Content-Type": "application/json" }
    });
    alert(res.data.message || "Order placed successfully!");
    fetchCrops();
  } catch (err) {
    console.error("Error placing order:", err);
    alert("Failed to place order. Please try again.");
  }
};


  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <div className="container my-5 flex-grow-1">
        <h2 className="text-center text-success mb-5">
          <FaSeedling className="me-2" />
          Available Crops
        </h2>

        {crops.length === 0 ? (
          <div className="text-center py-5">
            <FaSeedling className="text-muted" style={{ fontSize: "4rem", opacity: 0.5 }} />
            <h4 className="mt-3 text-muted">No crops available</h4>
            <p className="text-muted">Check back later for new crop listings</p>
          </div>
        ) : (
          <div className="row">
            {crops.map((crop) => (
              <div key={crop.id} className="col-md-6 col-lg-4 col-xl-3 mb-4">
                <div className="card h-100 shadow-sm border-0">
                  <div className="card-img-top crop-image-container">
                    {crop.image ? (
                      <img
                        src={`http://localhost:5000/${crop.image.replace(/\\/g, "/")}`}
                        className="crop-image"
                        alt={crop.name}
                      />
                    ) : (
                      <div className="crop-image-placeholder d-flex align-items-center justify-content-center">
                        <FaSeedling className="text-muted" size={48} />
                      </div>
                    )}
                  </div>

                  <div className="card-body">
                    <h5 className="card-title text-success">{crop.crop_type}</h5>

                    <div className="crop-details mb-3">
                       <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted">Cost:</span>
                        <span className="fw-semibold">{crop.cost}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted">Type:</span>
                        <span className="fw-semibold">{crop.crop_type}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted">Humidity:</span>
                        <span className="fw-semibold">{crop.humidity}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted">Quantity:</span>
                        <span className="fw-semibold">
                          <FaWeight className="me-1" />
                          {crop.quantity} kg
                        </span>
                      </div>
                      {crop.moisture_content && (
                        <div className="d-flex justify-content-between mb-2">
                          <span className="text-muted">Moisture:</span>
                          <span className="fw-semibold">{crop.moisture_content}%</span>
                        </div>
                      )}
                      {crop.water_level && (
                        <div className="d-flex justify-content-between">
                          <span className="text-muted">Water Level:</span>
                          <span className="fw-semibold">{crop.water_level}</span>
                        </div>
                      )}
                    </div>

                    <div className="d-grid gap-2">
                      <button onClick={() => handleOrder(crop)} className="btn btn-success">
                        <FaShoppingCart className="me-2" />
                        Order Now
                      </button>
                      <button onClick={() => handleUserCount(crop)} className="btn btn-outline-info">
                        <FaUsers className="me-2" />
                        View Farmers
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      
        {modalOpen && modalData && (
  <div
    className="modal show d-block"
    tabIndex="-1"
    onClick={() => setModalOpen(false)}
    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
  >
    <div className="modal-dialog modal-lg" onClick={(e) => e.stopPropagation()}>
      <div className="modal-content">
        <div className="modal-header bg-success text-white">
          <h5 className="modal-title">
            <FaUser className="me-2" />
            Farmers offering {modalData.crop.crop}
          </h5>
          <button
            type="button"
            className="btn-close btn-close-white"
            onClick={() => setModalOpen(false)}
          ></button>
        </div>
        <div className="modal-body">
          <h6 className="card-title">
            <FaUser className="me-2 text-success" />
            {modalData.crop.name || "Farmer"}
          </h6>
          <p className="card-text mb-1">
            <FaPhone className="me-2 text-muted" />
            {modalData.crop.phone_number || "N/A"}
          </p>
          {modalData.crop.address && (
            <p className="card-text small text-muted">{modalData.crop.address}</p>
          )}
          <a
            href={`tel:${modalData.crop.phone_number}`}
            className="btn btn-success btn-sm mt-2"
          >
            <FaPhone className="me-1" />
            Call Now
          </a>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={() => setModalOpen(false)}>
            Close
          </button>
        </div>
      </div>
    </div>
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
        }
        .card {
          border-radius: 15px;
          transition: all 0.3s ease;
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
        .btn {
          border-radius: 8px;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
}
