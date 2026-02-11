import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Adminsidebar from "./Adminsidebar";
import { Adminnav } from "./Adminnav";
import "./Admindashboard.css";
import "./Adminpackages.css";

export default function Adminchangepassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const API = process.env.REACT_APP_APIURL;
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      return toast.error("New password and confirm password do not match");
    }

    try {
      setLoading(true); // start loading
      const token = localStorage.getItem("adminToken"); // your login token
      const res = await axios.post(
        `${API}/api/admin/change-password`,
        { oldPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success(res.data.message);

      // Clear token and redirect to login
      localStorage.removeItem("adminToken");
      navigate("/adminlogin");

      // Reset form
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to change password");
    } finally {
      setLoading(false); // stop loading
    }
  };

  return (
    <div className="adashboard-container">
      <Adminsidebar />
      <div className="adashboard-main">
        <Adminnav />
        <div className="adashboard-content">
          <div className="package-form-card">
            <h2 className="package-form-title">Change Password</h2>
            <form onSubmit={handleSubmit} className="package-form">

              {/* Old Password */}
              <div className="form-group">
                <label>
                  Old Password <span className="required-star">*</span>
                </label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  required
                  placeholder="Enter old password"
                />
              </div>

              {/* New Password */}
              <div className="form-group">
                <label>
                  New Password <span className="required-star">*</span>
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  placeholder="Enter new password"
                />
              </div>

              {/* Confirm New Password */}
              <div className="form-group">
                <label>
                  Confirm New Password <span className="required-star">*</span>
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  placeholder="Confirm new password"
                />
              </div>

              <button 
                type="submit" 
                className="btn-submit" 
                disabled={loading}
              >
                {loading ? "Changing..." : "Change Password"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
