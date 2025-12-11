import axios from "axios";
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./AboutDoctor.css";

interface Doctor {
  id?: string;
  doctorName: string;
  firstName: string;
  lastName: string;
  degree: string;
  email: string;
  mobile: string;
  profilePhotoUrl?: string;
  description?: string;
  rating?: number;
  availableFrom?: string;
  availableTo?: string;
}

export default function AboutDoctor() {
  const location = useLocation();
  const navigate = useNavigate();
  const doctorName = location.state?.doctorName || "";
  const token = localStorage.getItem("token");
  const [doctor, setDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
    fetchDoctor();
  }, [doctorName, token]);

  const fetchDoctor = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/doctor/${doctorName}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setDoctor(response.data);
    } catch (error) {
      console.log("Error fetching doctor:", error);
    }
  };

  if (!doctor) {
    return <div className="loading">Loading doctor details...</div>;
  }

  return (
    <div className="about-doctor-container">
      <div className="doctor-card">
        {/* Doctor Profile Picture */}
        <div className="doctor-image">
          <img
            src={
              doctor.profilePhotoUrl ||
              "https://via.placeholder.com/200x200.png?text=Doctor"
            }
            alt={`${doctor.firstName} ${doctor.lastName}`}
          />
        </div>

        {/* Doctor Info */}
        <div className="doctor-info">
          <h2>
            Dr. {doctor.firstName} {doctor.lastName}
          </h2>
          <p className="doctor-degree">{doctor.degree}</p>
          <p className="doctor-description">
            {doctor.description || "No description provided."}
          </p>

          {/* Rating */}
          {doctor.rating && (
            <p className="doctor-rating">⭐ {doctor.rating.toFixed(1)} / 5</p>
          )}

          {/* Availability */}
          <p className="doctor-availability">
            Available: {doctor.availableFrom || "N/A"} -{" "}
            {doctor.availableTo || "N/A"}
          </p>

          {/* Contact Info */}
          <p className="doctor-contact">📧 {doctor.email}</p>
          <p className="doctor-contact">📞 {doctor.mobile}</p>

          {/* Book Appointment Button */}
          <button
            className="appointment-btn"
            onClick={() => navigate("/book-appointment", { state: { doctor } })}
          >
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
}
