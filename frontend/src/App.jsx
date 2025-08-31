import { Navigate, Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Farmer
import AddCrop from "./pages/farmer/AddCrop";
import FarmerDashboard from "./pages/farmer/Dashboard";
import EditCrop from "./pages/farmer/EditCrop";
import FarmerListCrop from "./pages/farmer/ListCrop";
import FarmerOrders from "./pages/farmer/Orders";
import FarmerProfile from "./pages/farmer/Profile";

// Buyer
import CropList from "./pages/buyer/CropList";
import BuyerDashboard from "./pages/buyer/Dashboard";
import BuyerOrders from "./pages/buyer/Orders";
import Profile from "./pages/buyer/Profile";

// Admin
import AdminDashboard from "./pages/admin/Dashboard";
import ManageBuyers from "./pages/admin/ManageBuyers";
import ManageFarmers from "./pages/admin/ManageFarmers";
import ManageOrders from "./pages/admin/ManageOrders";

export default function App() {
  const { user, loading } = useAuth();

  // PrivateRoute for role-based access
const PrivateRoute = ({ children, allowedRoles }) => {
  if (loading) return <div>Loading...</div>;

  console.log("Auth check:", { user, allowedRoles });
  console.log("Decision:", {
    isUser: !!user,
    role: user?.role,
    allowed: allowedRoles.includes(user?.role),
  });

  if (!user) return <Navigate to="/login" replace />;
  if (!allowedRoles.includes(user.role)) return <Navigate to="/" replace />;

  return children;
};



  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Farmer routes */}
        <Route
          path="/farmer/dashboard"
          element={
            <PrivateRoute allowedRoles={["farmer"]}>
              <FarmerDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/farmer/add"
          element={
            <PrivateRoute allowedRoles={["farmer"]}>
              <AddCrop />
            </PrivateRoute>
          }
        />
        <Route
          path="/farmer/edit/:id"
          element={
            <PrivateRoute allowedRoles={["farmer"]}>
              <EditCrop />
            </PrivateRoute>
          }
        />
        <Route
          path="/farmer/orders"
          element={
            <PrivateRoute allowedRoles={["farmer"]}>
              <FarmerOrders />
            </PrivateRoute>
          }
        />
        <Route
          path="/farmer/profile"
          element={
            <PrivateRoute allowedRoles={["farmer"]}>
              <FarmerProfile />
            </PrivateRoute>
          }
        />
        <Route
          path="/farmer/crops"
          element={
            <PrivateRoute allowedRoles={["farmer"]}>
              <FarmerListCrop />
            </PrivateRoute>
          }
        />

        {/* Buyer routes */}
        <Route
          path="/buyer/dashboard"
          element={
            <PrivateRoute allowedRoles={["buyer"]}>
              <BuyerDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/buyer/crops"
          element={
            <PrivateRoute allowedRoles={["buyer"]}>
              <CropList />
            </PrivateRoute>
          }
        />
        <Route
          path="/buyer/orders"
          element={
            <PrivateRoute allowedRoles={["buyer"]}>
              <BuyerOrders />
            </PrivateRoute>
          }
        />
        <Route
          path="/buyer/profile"
          element={
            <PrivateRoute allowedRoles={["buyer"]}>
              <Profile />
            </PrivateRoute>
          }
        />

        {/* Admin routes */}
        <Route
          path="/admin/dashboard"
          element={
            <PrivateRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/farmers"
          element={
            <PrivateRoute allowedRoles={["admin"]}>
              <ManageFarmers />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/buyers"
          element={
            <PrivateRoute allowedRoles={["admin"]}>
              <ManageBuyers />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <PrivateRoute allowedRoles={["admin"]}>
              <ManageOrders />
            </PrivateRoute>
          }
        />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
