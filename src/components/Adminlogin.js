import React, { useState } from "react";
import axios from "axios";
import "./Adminlogin.css";
import { useNavigate } from "react-router-dom";

export default function Adminlogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const API=process.env.REACT_APP_APIURL; 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post(`${API}/api/admin/login`, {
        username,
        password,
      });

      // Save token in localStorage
      localStorage.setItem("adminToken", res.data.token);

      // Redirect to admin dashboard (or wherever you want)
      navigate("/admindashboard");
    } catch (err) {
      setError(
        err.response?.data?.error || "Login failed. Please check your credentials."
      );
    }
  };

  return (
    <div
      className="admin-wrapper"
      style={{
        backgroundImage: "url('/images/authlogin-image.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
      }}
    >
      <div className="admin-overlay"></div>

      <img
        src="/images/dreamznmiiles-logo-white-transparent.png"
        alt="Logo"
        className="admin-logo"
      />

      <div className="admin-container">
        <div className="admin-card admin-animate-fade">
          <h2 className="admin-title">Welcome Back</h2>
          <p className="admin-subtitle">Please sign in to continue</p>

          {error && <p className="admin-error">{error}</p>}

          <form className="admin-form" noValidate onSubmit={handleSubmit}>
            <div className="admin-input-group">
              <span className="admin-input-icon">
                <i className="fa fa-user"></i>
              </span>
              <input
                type="text"
                className="admin-input"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="admin-input-group">
              <span className="admin-input-icon">
                <i className="fa fa-lock"></i>
              </span>
              <input
                type={showPassword ? "text" : "password"}
                className="admin-input"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <span
                className="admin-input-icon admin-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                <i
                  className={`fa ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
                ></i>
              </span>
            </div>

            {/* <div className="admin-options">
              <label className="admin-checkbox">
                <input type="checkbox" /> Remember me
              </label>
              <a href="#" className="admin-forgot">
                Forgot Password?
              </a>
            </div> */}

            <button type="submit" className="admin-btn">
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
