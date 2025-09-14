import { useEffect, useState } from "react";
import { FaCheck, FaSeedling, FaShoppingBag, FaTimes, FaTruck, FaUser } from "react-icons/fa";
import Navbar from "../../components/Navbar";
import { useAuth } from "../../context/AuthContext";
import API from "../../services/api";

export default function FarmerOrders() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setOrdersLoading(true);
        setError(null);

        const farmerId = localStorage.getItem("user_id") || (user && user.id);
        if (!farmerId) {
          setError("Farmer ID not found. Please log in again.");
          setOrdersLoading(false);
          return;
        }

        const res = await API.get(`/farmers/orders/${farmerId}`);
        setOrders(res.data);
        
      } catch (err) {
        console.error(err);
        setError("Failed to fetch orders. Check server and CORS.");
      } finally {
        setOrdersLoading(false);
      }
    };

    if (!authLoading) fetchOrders();
  }, [user, authLoading]);

  const updateStatus = async (orderId, newStatus) => {
    try {
      await API.put(`/farmers/orders/update/${orderId}`, { status: newStatus });
      setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    } catch (err) {
      console.error(err);
      alert("Failed to update order.");
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "pending": return "badge-pending";
      case "confirmed": return "badge-confirmed";
      case "completed": return "badge-completed";
      case "rejected": return "badge-rejected";
      default: return "badge-default";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending": return <FaShoppingBag className="me-1" />;
      case "confirmed": return <FaCheck className="me-1" />;
      case "completed": return <FaTruck className="me-1" />;
      case "rejected": return <FaTimes className="me-1" />;
      default: return <FaShoppingBag className="me-1" />;
    }
  };

  if (authLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100" style={{ background: 'linear-gradient(to bottom, #f0f8ff, #e0ffe0)' }}>
      <Navbar />

      <div className="container my-5 flex-grow-1">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="text-gradient fw-bold" style={{ background: 'linear-gradient(90deg,#1e3c72,#2a5298)', WebkitBackgroundClip: 'text', color: 'transparent' }}>
            <FaShoppingBag className="me-2" /> Orders Received
          </h2>
          <span className="badge badge-orders fs-6">{orders.length} order{orders.length !== 1 ? 's' : ''}</span>
        </div>

        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        {ordersLoading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-success" role="status"></div>
            <span className="ms-2">Loading orders...</span>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-5">
            <FaShoppingBag style={{ fontSize: '4rem', color: '#ccc' }} />
            <h4 className="mt-3 text-muted">No orders yet</h4>
          </div>
        ) : (
          <div className="row">
            {orders.map((order, index) => (
              <div key={order.id} className="col-lg-6 col-xl-4 mb-4">
                <div className="card card-gradient h-100 shadow-sm border-0">
                  <div className="card-header bg-transparent border-0 pt-3 d-flex justify-content-between align-items-center">
                    <span className="text-muted">Order #{index + 1}</span>
                    <span className={`badge ${getStatusBadgeClass(order.status)} fs-6`}>
                      {getStatusIcon(order.status)}
                      {order.status}
                    </span>
                  </div>
                  
                  <div className="card-body">
                    <h6 className="text-primary mb-2"><FaSeedling className="me-2" /> Crop Details</h6>
                    <p><strong>Type:</strong> {order.crop_type} | <strong>Quantity:</strong> {order.quantity} kg</p>

                    <h6 className="text-primary mb-2"><FaUser className="me-2" /> Buyer Info</h6>
                    <p><strong>Name:</strong> {order.buyer_name} | <strong>Contact:</strong> {order.buyer_number}</p>

                    <h6 className="text-primary mb-2">Order Date</h6>
                    <p>{new Date(order.created_at).toLocaleString()}</p>

                    <h6 className="text-primary mb-2"> Buyer </h6>
                    <p> <strong>Address:  </strong>  {order.buyer_address} </p>
                  </div>

                  <div className="card-footer bg-transparent border-0 pb-3">
                    {order.status === "pending" && (
                      <div className="d-flex gap-2">
                        <button className="btn btn-success flex-grow-1" onClick={() => updateStatus(order.id, "confirmed")}>
                          <FaCheck /> Confirm
                        </button>
                        <button className="btn btn-danger flex-grow-1" onClick={() => updateStatus(order.id, "rejected")}>
                          <FaTimes /> Reject
                        </button>
                      </div>
                    )}
                    {order.status === "confirmed" && (
                      <button className="btn btn-gradient w-100" onClick={() => updateStatus(order.id, "completed")}>
                        <FaTruck /> Complete Order
                      </button>
                    )}
                    {(order.status === "completed" || order.status === "rejected") && (
                      <small className="text-muted d-block text-center">Order {order.status}</small>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <footer className="text-white text-center py-4" style={{ background: 'linear-gradient(90deg,#1e3c72,#2a5298)' }}>
        &copy; {new Date().getFullYear()} AgroGas
      </footer>

      <style>{`
        .card-gradient {
          border-radius: 20px;
          background: linear-gradient(145deg,#ffffff,#f0f0ff);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card-gradient:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 25px rgba(0,0,0,0.2);
        }
        .badge-orders {
          background: linear-gradient(90deg,#1e3c72,#2a5298);
          color: #fff;
          padding: 0.5em 1em;
          border-radius: 20px;
        }
        .badge-pending { background: linear-gradient(90deg,#f7b733,#fc4a1a); color: #fff; }
        .badge-confirmed { background: linear-gradient(90deg,#36d1dc,#5b86e5); color: #fff; }
        .badge-completed { background: linear-gradient(90deg,#00b09b,#96c93d); color: #fff; }
        .badge-rejected { background: linear-gradient(90deg,#e52d27,#b31217); color: #fff; }
        .btn-gradient { background: linear-gradient(90deg,#36d1dc,#5b86e5); color: #fff; border: none; }
        .btn-gradient:hover { opacity: 0.9; }
      `}</style>
    </div>
  );
}
