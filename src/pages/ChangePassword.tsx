import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./ChangePassword.css";

export default function ChangePassword() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");

  const toggleShowNewPassword = () => setShowNewPassword((prev) => !prev);
  const toggleShowConfirmPassword = () => setShowConfirmPassword((prev) => !prev);

  const handleChangePassword = async () => {
    if (!newPassword || !confirmPassword) {
      setMessage("⚠️ Please fill both password fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setMessage("❌ Passwords do not match!");
      return;
    }
    try {
      const response = await axios.post(
        "http://localhost:8080/public/change-password",
        { email, newPassword }
      );
      if (response.data.success) {
        setMessage(response.data.message);
        setTimeout(() => {
          navigate("/signin");
        }, 1000);
      } else {
        setMessage(response.data.message);
      }
    } catch (error) {
      setMessage("⚠️ Error changing password. Please try again later.");
      console.error(error);
    }
  };

  return (
    <div className="cp-wrapper">
      <div className="cp-card">
        <h2 className="cp-title">Change Password</h2>

        {/* New Password Field with Sliding Eye */}
        <div className="cp-input-wrapper">
          <input
            type={showNewPassword ? "text" : "password"}
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className={`cp-input ${showNewPassword ? "show-password" : ""}`}
          />
          <button
            type="button"
            className={`cp-show-btn sliding-eye ${showNewPassword ? "visible" : ""}`}
            onClick={toggleShowNewPassword}
            aria-label={showNewPassword ? "Hide new password" : "Show new password"}
          >
            👁️
          </button>
        </div>

        {/* Confirm Password Field with simple Show/Hide button */}
        <div className="cp-input-wrapper">
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={`cp-input ${showConfirmPassword ? "show-password" : ""}`}
          />
          <button
            type="button"
            className="cp-show-btn"
            onClick={toggleShowConfirmPassword}
            aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
          >
            {showConfirmPassword ? "Hide" : "Show"}
          </button>
        </div>

        <button className="cp-btn" onClick={handleChangePassword}>
          Change Password
        </button>

        {message && <p className="cp-message">{message}</p>}
      </div>
    </div>
  );
}
