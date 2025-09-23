/**
 * Profile Page Component
 * Author: [Your Name]
 * Created: [Date]
 * Description: Displays and allows editing of user profile information
 */

import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Profile.css";
import { country_and_states } from "../assets/country_and_states";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [editable, setEditable] = useState(false);
  const [editedUser, setEditedUser] = useState({});
  const [profileImage, setProfileImage] = useState(null);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const response = await axios.get("http://localhost:8080/user/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(response.data);
      setEditedUser(response.data);
    } catch (error) {
      console.error("Error fetching user profile:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedUser({ ...editedUser, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setProfileImage(file);
  };

const handleSave = async () => {
  try {
    const formData = new FormData();
    formData.append("file", profileImage); // Profile Image file
    formData.append("user", JSON.stringify(editedUser)); // Edited User data as string

    const response = await axios.put(
      "http://localhost:8080/user/profile", // Assuming the API endpoint is correct
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setMessage("Profile updated successfully!");
    setEditable(false);
    fetchUserData();
  } catch (error) {
    console.error("Error updating profile:", error);
    setMessage("Failed to update profile.");
  }
};




  const handleCountryChange = (e) => {
    const countryCode = e.target.value;
    setEditedUser({ ...editedUser, country: countryCode, state: "" });
  };

  const handleStateChange = (e) => {
    setEditedUser({ ...editedUser, state: e.target.value });
  };

  if (!user) return <div className="profile-container">Loading...</div>;

  return (
    <div className="profile-wrapper">
      <h1 className="profile-header slide-in">User Profile</h1>

      <div className="profile-section row-reverse">
        <div className="profile-photo-section fade-in">
          <img
            src={
              profileImage
                ? URL.createObjectURL(profileImage)
                : user.profilePhotoUrl || "/default-profile.png"
            }
            alt="Profile"
            className="profile-img"
          />
          <p>JPG or PNG no larger than 5 MB</p>
          {editable && (
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="file-input"
            />
          )}
        </div>

        <div className="profile-form-section fade-in">
          <h2>Account Details</h2>
          <form className="form-grid">
            {[
              { label: "Username", name: "userName" },
              { label: "First name", name: "firstName" },
              { label: "Last name", name: "lastName" },
              { label: "Email address", name: "email" },
              { label: "Mobile", name: "mobile" },
            ].map((field) => (
              <div key={field.name}>
                <label>{field.label}</label>
                {editable ? (
                  <input
                    type="text"
                    name={field.name}
                    value={editedUser[field.name] || ""}
                    onChange={handleChange}
                    className="editable-input"
                  />
                ) : (
                  <div className="underline-text">
                    {editedUser[field.name] || "-"}
                  </div>
                )}
              </div>
            ))}

            <div>
              <label>Country</label>
              {editable ? (
                <select
                  name="country"
                  value={editedUser.country || ""}
                  onChange={handleCountryChange}
                  className="editable-input"
                >
                  <option value="">Select Country</option>
                  {Object.entries(country_and_states.country).map(
                    ([code, name]) => (
                      <option key={code} value={code}>
                        {name}
                      </option>
                    )
                  )}
                </select>
              ) : (
                <div className="underline-text">
                  {country_and_states.country[editedUser.country] || "-"}
                </div>
              )}
            </div>

            <div>
              <label>State</label>
              {editable ? (
                <select
                  name="state"
                  value={editedUser.state || ""}
                  onChange={handleStateChange}
                  disabled={!editedUser.country}
                  className="editable-input"
                >
                  <option value="">Select State</option>
                  {editedUser.country &&
                    country_and_states.states[editedUser.country]?.map(
                      (state) => (
                        <option key={state.code} value={state.code}>
                          {state.name}
                        </option>
                      )
                    )}
                </select>
              ) : (
                <div className="underline-text">
                  {
                    country_and_states.states[editedUser.country]?.find(
                      (s) => s.code === editedUser.state
                    )?.name || "-"
                  }
                </div>
              )}
            </div>

            <div className="checkbox-row">
              <label>
                <input
                  type="checkbox"
                  checked={editedUser.sentimentAnalysis || false}
                  onChange={(e) =>
                    setEditedUser({
                      ...editedUser,
                      sentimentAnalysis: e.target.checked,
                    })
                  }
                  disabled={!editable}
                />
                Enable Sentiment Analysis
              </label>
            </div>
          </form>

          <div className="button-row">
            {editable ? (
              <>
                <button className="save-btn" onClick={handleSave}>
                  Save Changes
                </button>
                <button
                  className="cancel-btn"
                  onClick={() => {
                    setEditedUser(user);
                    setEditable(false);
                    setProfileImage(null);
                  }}
                >
                  Cancel
                </button>
              </>
            ) : (
              <button className="edit-btn" onClick={() => setEditable(true)}>
                Edit Profile
              </button>
            )}
          </div>

          {message && <div className="status-message">{message}</div>}
        </div>
      </div>
    </div>
  );
};

export default Profile;
