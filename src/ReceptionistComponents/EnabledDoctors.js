import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import AppServices from "../services/AppServices";
import doc1 from "../assets/img/doc1.jpg";

import "../DoctorCSS/EnabledDoctors.css"

const EnabledDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [viewMode, setViewMode] = useState("card"); // "card" or "list"

  // Fetch doctors from the database
  const fetchDoctors = async () => {
    try {
      const data = await AppServices.getAllDoctors(); // Fetch from the backend
      console.log(data);
      setDoctors(data.filter((doctor) => doctor.doctorStatus == "ENABLED"));
      console.log(doctors);
    } catch (error) {
      console.error("Error fetching doctors:", error);
      alert("Failed to fetch doctors' information.");
    }
  };
  console.log(doctors);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (doctor) => {
    setSelectedDoctor(doctor);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDoctor(null);
    document.body.style.overflow = "auto";
  };

  return (
    <div className="enabled-doctor-view">
      <div className="enabled-doctor-card-list">
        <h1>Our Doctors</h1>
        <div className="imagescard mt-4">
          <div className="enabled-doctor-list-container">
            {doctors.length > 0 ? (
              doctors.map((doctor) => (
                <div className="enabled-doctor-list-item" key={doctor.id}>
                  <div className="enabled-doctor-list-item-card">
                    <img
                      src={doctor.img || doc1}
                      className="card-img-top"
                      alt={doctor.name}
                    />
                    <div className="enabled-doctor-card-body">
                      <h5 className="card-title">{doctor.name}</h5>
                      <p className="card-text">( {doctor.specialties} )</p>
                      <button
                        className="btn btn-primary"
                        onClick={() => handleViewDetails(doctor)}
                      >
                        View Details
                      </button>
                    </div>
                    <div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center">No Doctors Available.</p>
            )}
          </div>
        </div>
      </div>
      {isModalOpen && selectedDoctor && (
        <div
          id="modal-overlay"
          className="d-flex justify-content-center align-items-center position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-75"
          style={{ zIndex: "1050" }}
        >
          <div
            id="modal-content"
            className="modal-content bg-white rounded-3 p-4 position-relative dummy-doctor-model-content"
            style={{ maxWidth: "500px" }}
          >
            <button
              id="modal-close-btn"
              className="btn-close position-absolute top-0 end-0 mt-2 me-2"
              aria-label="Close"
              onClick={closeModal}
            ></button>
            <div className="text-center">
              <img
                src={selectedDoctor.img || doc1}
                alt={selectedDoctor.name}
                className="rounded-circle mb-3"
                style={{ width: "150px", height: "150px", objectFit: "cover" }}
              />
              <h3>{selectedDoctor.name}</h3>
              {Object.entries(selectedDoctor).map(([key, value]) => {
                if (key === "id" || key === "img" || key === "status") {
                  return null;
                }
                return (
                  <p key={key}>
                    <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong>{" "}
                    {value}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnabledDoctors;