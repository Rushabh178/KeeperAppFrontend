import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { country_and_states } from '../assets/country_and_states.js';
import './SignUp.css';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

function SignUp() {
  const navigate = useNavigate();

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [sentimentAnalysis, setSentimentAnalysis] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleCountryChange = (e) => {
    const countryCode = e.target.value;
    setSelectedCountry(countryCode);
    setSelectedState("");
  };

  const handleStateChange = (e) => {
    setSelectedState(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userData = {
      userName,
      firstName,
      lastName,
      email,
      mobile,
      password,
      sentimentAnalysis,
      country: selectedCountry,
      state: selectedState,
    };

    try {
      await axios.post('http://localhost:8080/public/signup', userData);
      setSuccessMessage(`✅ Welcome ${firstName}! You’ve successfully joined Echoes of the Week 🌟`);
      setTimeout(() => {
        navigate('/signin');
      }, 2500);
    } catch (error) {
      console.error("Error creating user:", error);
      setSuccessMessage("❌ Failed to register. Please try again.");
    }
  };

  return (
    <div className="SignUp">
      <form onSubmit={handleSubmit}>
        <div className="Form">
          <h2 style={{ textAlign: 'center', color: '#3b3bff', marginBottom: '1.5rem' }}>Sign Up</h2>

          {successMessage && (
            <div className="success-message" style={{
              color: successMessage.includes("Welcome") ? "green" : "red",
              marginBottom: "1rem",
              fontWeight: '600'
            }}>
              {successMessage}
            </div>
          )}

          <span>First Name</span>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Enter your First name"
            required
          />

          <span>Last Name</span>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Enter your Last name"
          />

          <span>User Name</span>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Choose a unique username"
            required
          />
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />

          <span>Mobile</span>
          <input
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="Enter your Mobile Number"
            required
          />

          <span>Password</span>
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <div className="statecity1">
            <span>Select Country</span>
            <select className="state" value={selectedCountry} onChange={handleCountryChange} required>
              <option value="">Select Country</option>
              {Object.entries(country_and_states.country).map(([code, name]) => (
                <option key={code} value={code}>{name}</option>
              ))}
            </select>

            <span>Select State</span>
            <select
              className="city"
              value={selectedState}
              onChange={handleStateChange}
              disabled={!selectedCountry}
              required
            >
              <option value="">Select State</option>
              {selectedCountry &&
                country_and_states.states[selectedCountry].map((state) => (
                  <option key={state.code} value={state.code}>
                    {state.name}
                  </option>
                ))}
            </select>
          </div>

          <div className="sentiment-optin">
            <label>
              <input
                type="checkbox"
                checked={sentimentAnalysis}
                onChange={(e) => setSentimentAnalysis(e.target.checked)}
              />{" "}
              I want to receive weekly sentiment analysis.
            </label>
          </div>

          <button className="Registerbutton" type="submit">Register</button>
        </div>
      </form>
    </div>
  );
}

export default SignUp;
