import React, { useEffect, useState } from 'react';
import ImageCard from '../components/ImageCard';
import './Appointment.css';
import axios from 'axios';
import Header from '../components/Header';

const Appointment = () => {
  const token = localStorage.getItem("token");
  const [allDoctors, setAllDoctors] = useState([]);

  const fetchAllDoctors = async () => {
    try {
      const response = await axios.get("http://localhost:8080/doctor/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAllDoctors(response.data);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }
  };

  useEffect(() => {
    fetchAllDoctors();
  }, []);

  return (
    <div>
      <Header/>
    <div className="appo">
      
      {allDoctors.map((doctor: any) => (
        <ImageCard
          key={doctor.id}
          name={doctor.doctorName}
          firstName={doctor.firstName}
          lastName={doctor.lastName}
          imgSrc={doctor.profilePhotoUrl}
          qualification={doctor.degree}
          description={doctor.description}
        />
      ))}
    </div>
    </div>
  );
};

export default Appointment;
