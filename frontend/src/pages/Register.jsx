// src/pages/Register.jsx
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from "react";
import { FaEnvelope, FaIdCard, FaKey, FaLock, FaMapMarkerAlt, FaPhone, FaUser, FaUserPlus } from "react-icons/fa";
import API from "../services/api";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    number: "",
    aadhar_id: "",
    password: "",
    address: "",
    role: "buyer",
  });
  const [otp, setOtp] = useState(""); 
  const [showOtpDialog, setShowOtpDialog] = useState(false); 
  const [msg, setMsg] = useState("");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Validation function
  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = "Invalid email";
    if (!form.number.match(/^\d{10}$/)) errs.number = "Phone must be 10 digits";
    if (!form.aadhar_id.match(/^\d{12}$/)) errs.aadhar_id = "Aadhar must be 12 digits";
    if (!form.password || form.password.length < 6) errs.password = "Password must be 6+ characters";
    if (!form.address.trim()) errs.address = "Address is required";
    return errs;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return; // stop if errors

    try {
      await API.post("/register/send-otp", { email: form.email });
      setShowOtpDialog(true);
      setMsg("OTP sent to your email!");
    } catch (err) {
      setMsg(err.response?.data?.error || "Error sending OTP");
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp.match(/^\d{6}$/)) {
      setMsg("OTP must be 6 digits");
      return;
    }
    try {
      const res = await API.post("/register", { ...form, otp });
      setMsg(res.data.message);
      setShowOtpDialog(false);
      window.location.href = "/login";
    } catch (err) {
      setMsg(err.response?.data?.error || "Invalid OTP");
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">

    <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow">
  <div className="container d-flex justify-content-center">
    <a className="navbar-brand fw-bold fs-3" href="/">AI-Powered AgroGas </a>
  </div>
</nav>



 

      {/* Main Content */}
      <div className="d-flex justify-content-center align-items-center flex-grow-1 mt-3">
        {!showOtpDialog ? (
          <form onSubmit={handleRegister} className="bg-white rounded-4 shadow-lg p-5" style={{ width: "400px", background: "linear-gradient(to bottom, #ffffff, #e6f5e6)" }}>
            <h2 className="text-center mb-4 fw-bold text-success"><FaUserPlus className="me-2" /> Register</h2>

            {/* Name */}
            <div className="mb-3 input-group shadow-sm">
              <span className="input-group-text bg-success text-white"><FaUser /></span>
              <input name="name" placeholder="Name" className="form-control" onChange={handleChange} />
            </div>
            {errors.name && <div className="text-danger mb-2">{errors.name}</div>}

            {/* Email */}
            <div className="mb-3 input-group shadow-sm">
              <span className="input-group-text bg-success text-white"><FaEnvelope /></span>
              <input name="email" type="email" placeholder="Email" className="form-control" onChange={handleChange} />
            </div>
            {errors.email && <div className="text-danger mb-2">{errors.email}</div>}

            {/* Phone */}
            <div className="mb-3 input-group shadow-sm">
              <span className="input-group-text bg-success text-white"><FaPhone /></span>
              <input name="number" placeholder="Phone Number" className="form-control" onChange={handleChange} />
            </div>
            {errors.number && <div className="text-danger mb-2">{errors.number}</div>}

            {/* Aadhaar */}
            <div className="mb-3 input-group shadow-sm">
              <span className="input-group-text bg-success text-white"><FaIdCard /></span>
              <input name="aadhar_id" placeholder="Aadhar ID" className="form-control" onChange={handleChange} />
            </div>
            {errors.aadhar_id && <div className="text-danger mb-2">{errors.aadhar_id}</div>}

            {/* Address */}
            <div className="mb-3 input-group shadow-sm">
              <span className="input-group-text bg-success text-white"><FaMapMarkerAlt /></span>
              <input name="address" placeholder="Address" className="form-control" onChange={handleChange} />
            </div>
            {errors.address && <div className="text-danger mb-2">{errors.address}</div>}

            {/* Password */}
            <div className="mb-3 input-group shadow-sm">
              <span className="input-group-text bg-success text-white"><FaLock /></span>
              <input name="password" type="password" placeholder="Password" className="form-control" onChange={handleChange} />
            </div>
            {errors.password && <div className="text-danger mb-2">{errors.password}</div>}

            {/* Role */}
            <div className="mb-3">
              <select name="role" className="form-select shadow-sm" onChange={handleChange}>
                <option value="buyer">Buyer</option>
                <option value="farmer">Farmer</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {msg && <div className="alert alert-info py-2">{msg}</div>}

            <button type="submit" className="btn btn-success w-100 py-2 fw-bold">Register</button>
          </form>
        ) : (
          <div className="bg-white rounded-4 shadow-lg p-5" style={{ width: "400px", background: "linear-gradient(to bottom, #ffffff, #e6f5e6)" }}>
            <h2 className="text-center mb-4 fw-bold text-success"><FaKey className="me-2" /> Enter OTP</h2>
            <div className="mb-3 input-group shadow-sm">
              <span className="input-group-text bg-success text-white"><FaKey /></span>
              <input
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="6-digit OTP"
                className="form-control"
              />
            </div>
            {msg && <div className="alert alert-info py-2">{msg}</div>}
            <button onClick={handleVerifyOtp} className="btn btn-success w-100 py-2 fw-bold">Verify OTP</button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-success text-white text-center py-4 mt-auto shadow mt-2">
        <p className="mb-0">&copy; {new Date().getFullYear()} AgroGas. All rights reserved.</p>
      </footer>
    </div>
  );
}
