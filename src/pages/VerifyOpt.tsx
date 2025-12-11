import React, { useState } from "react";
import { MuiOtpInput } from "mui-one-time-password-input";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import "./VerifyOtp.css";

export default function VerifyOtp() {
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [verified, setVerified] = useState(false);
  const navigate = useNavigate();

  const handleOtpChange = (newValue) => setOtp(newValue);

  const sendOTP = async () => {
    if (!email) {
      setMessage("🌻 Please share your email to let the warmth in.");
      return;
    }
    try {
      const response = await axios.post("http://localhost:8080/public/send-otp", { email });
      if (response.data.success) {
        setOtpSent(true);
        setMessage("💛 A cozy code is waiting in your inbox.");
      } else setMessage("❌ Unable to send OTP. Let’s try again with a smile.");
    } catch (error) {
      setMessage("⚠️ The sun clouded over. Please try again soon.");
    }
  };

  const verifyOTP = async () => {
    try {
      const response = await axios.post(
        "http://localhost:8080/public/otp-verify",
        { email, otp },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.success) {
        setMessage("✅ Welcome! The diary heart opens for you.");
        setVerified(true);
        setTimeout(() => {
          navigate("/changePassword", { state: { email } });
        }, 1500);
      } else {
        setMessage("❌ Oops! That code didn’t match. Try gently again.");
      }
    } catch (error) {
      setMessage("⚠️ The connection needs more sunshine. Try soon!");
    }
  };

  return (
    <div className="otp-page-yellow">
      <div className="otp-wrapper-yellow">
        <motion.div
          className="otp-card-yellow"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h2 className="otp-title-yellow">Unlock Your Sunny Diary</h2>
          <p className="otp-subtitle-yellow">Every memory shines like the morning sun ☀️</p>

          {!verified && (
            <>
              <motion.input
                whileFocus={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                type="email"
                placeholder="Your glowing email address"
                value={email}
                className="otp-input-field-yellow"
                onChange={(e) => setEmail(e.target.value)}
              />

              {!otpSent && (
                <motion.button
                  whileHover={{ scale: 1.08, boxShadow: "0 0 12px #ffe066" }}
                  whileTap={{ scale: 0.95 }}
                  className="otp-btn-yellow"
                  onClick={sendOTP}
                >
                  Send Sunbeam Code
                </motion.button>
              )}

              {otpSent && (
                <AnimatePresence>
                  <motion.div
                    key="otp"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6 }}
                  >
                    <MuiOtpInput
                      value={otp}
                      onChange={handleOtpChange}
                      length={6}
                      className="otp-input-yellow"
                    />

                    <motion.button
                      whileHover={{ scale: 1.06, boxShadow: "0 0 12px #ffe066" }}
                      whileTap={{ scale: 0.95 }}
                      className="otp-btn-yellow"
                      onClick={verifyOTP}
                    >
                      Unlock Memories
                    </motion.button>
                  </motion.div>
                </AnimatePresence>
              )}
            </>
          )}

          {message && <p className="otp-message-yellow">{message}</p>}

          <AnimatePresence>
            {verified && (
              <motion.div
                className="poetic-message-yellow"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              >
                🌼 “Warmth blooms with every memory you recall.” <br />
                Welcome back, sunbeam!
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
