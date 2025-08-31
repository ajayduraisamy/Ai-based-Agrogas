import { useState } from "react";
import { useAuth } from "../context/AuthContext"; 

import API from "../services/api";
import { FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from "react-router-dom"; // <- import

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate(); // <- initialize
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const errs = {};
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = "Invalid email";
    if (!form.password) errs.password = "Password is required";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    console.log(form); 
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    try {
      const res = await API.post("/login", form);
      login(res.data.token, res.data);
      
      setMsg("Login successful!");

      // Role-based redirect
      if (res.data.role === "admin") {
        navigate("/admin/dashboard");
      } else if (res.data.role === "farmer") {
        navigate("/farmer/dashboard");
      } else {
        navigate("/buyer/dashboard");
      }

    } catch (err) {
      setMsg(err.response?.data?.error || "Invalid credentials");
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">

      <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow">
        <div className="container d-flex justify-content-center">
          <a className="navbar-brand fw-bold fs-3" href="/">AI-Powered AgroGas</a>
        </div>
      </nav>

      {/* Main Content */}
      <div className="d-flex justify-content-center align-items-center flex-grow-1">
        <form onSubmit={handleSubmit} className="bg-white rounded-4 shadow-lg p-5" style={{ width: "400px", background: "linear-gradient(to bottom, #ffffff, #e6f5e6)" }}>
          <h2 className="text-center mb-4 fw-bold text-success"><FaSignInAlt className="me-2" /> Login</h2>

          <div className="mb-3 input-group shadow-sm">
            <span className="input-group-text bg-success text-white"><FaEnvelope /></span>
            <input name="email" type="email" placeholder="Email" className="form-control" onChange={handleChange} />
          </div>
          {errors.email && <div className="text-danger mb-2">{errors.email}</div>}

          <div className="mb-3 input-group shadow-sm">
            <span className="input-group-text bg-success text-white"><FaLock /></span>
            <input name="password" type="password" placeholder="Password" className="form-control" onChange={handleChange} />
          </div>
          {errors.password && <div className="text-danger mb-2">{errors.password}</div>}

          {msg && <div className="alert alert-info py-2">{msg}</div>}

          <button type="submit" className="btn btn-success w-100 py-2 fw-bold">Login</button>
        
        <div className="text-center mt-3">
  <span>Don't have an account? </span>
  <a href="/register" className="text-success fw-bold">Register</a>
</div>

</form>
      </div>

      <footer className="bg-success text-white text-center py-4 mt-auto shadow">
        <p className="mb-0">&copy; {new Date().getFullYear()} AgroGas. All rights reserved.</p>
      </footer>
    </div>
  );
}
