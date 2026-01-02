import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css"; // Bootstrap styles
import "../DoctorCSS/AddPatient.css"; // Custom CSS
import axios from "axios"; // For API requests
import AppServices from "../services/AppServices";

function ViewPatientdiseage() {
  const [patients, setPatients] = useState([]); // State to hold the list of patients
  const [filteredPatients, setFilteredPatients] = useState([]); // State for filtered patients
  const [searchName, setSearchName] = useState(""); // State for the search input for name
  const [searchMobile, setSearchMobile] = useState(""); // State for the search input for mobile
  const [searchDisease, setSearchDisease] = useState(""); // State for the search input for disease
  const [searchReport, setSearchReport] = useState(""); // State for the search input for report
  const [searchDate, setSearchDate] = useState(""); // State for the search input for date
  const [errors, setErrors] = useState({}); // State for storing errors

  // Fetch the list of patients from the backend on mount
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await axios.get(AppServices.getUrl() + "/patientdisease", {
          headers: AppServices.getHeaders(),
        });
        console.log("Patients fetched from API:", response.data);
        setPatients(response.data);
      } catch (error) {
        console.error("Error fetching patients:", error);
      }
    };

    fetchPatients();
  }, []);

  // Filter patients whenever search inputs or patients array change
  useEffect(() => {
    const filterPatients = () => {
      const filtered = patients.filter((patient) => {
        const patientDate = new Date(patient.dateTime).toLocaleDateString(); // Extract only the date part
        const searchDateOnly = searchDate ? new Date(searchDate).toLocaleDateString() : ""; // Extract only the date part from search input

        return (
          (!searchName || (patient.name && patient.name.toLowerCase().includes(searchName.toLowerCase()))) &&
          (!searchMobile || (patient.mobile && patient.mobile.includes(searchMobile))) &&
          (!searchDisease || (patient.disease && patient.disease.toLowerCase().includes(searchDisease.toLowerCase()))) &&
          (!searchReport || (patient.report && patient.report.toLowerCase().includes(searchReport.toLowerCase()))) &&
          (!searchDate || patientDate === searchDateOnly)
        );
      });

      // console.log("Filtered Patients:", filtered);
      setFilteredPatients(filtered);
    };

    filterPatients();
  }, [patients, searchName, searchMobile, searchDisease, searchReport, searchDate]);

  // Function to validate inputs
  const validateSearch = () => {
    const newErrors = {};

    // Name validation - only alphabetic characters and spaces allowed
    if (searchName && !/^[A-Za-z\s]*$/.test(searchName)) {
      newErrors.name = "Name can only contain letters and spaces.";
    }

    // Mobile validation - must be exactly 10 digits
    if (searchMobile && !/^\d{10}$/.test(searchMobile)) {
      newErrors.mobile = "Mobile number must be 10 digits and only numbers allowed.";
    }

    // Report validation - must not be empty
    if (searchReport && searchReport.trim() === "") {
      newErrors.report = "Report cannot be empty.";
    }

    // Date validation - must be a valid date
    if (searchDate && isNaN(Date.parse(searchDate))) {
      newErrors.date = "Date must be a valid date.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Return true if no errors
  };

  return (
    <div className="pt-4">
      <div className="patient-list">
        <h2 className="text-center">Disease Patients List</h2>

        {/* Search Bars for Name, Mobile, Disease, Report, Date in One Row */}
        <div className="view-patient-disease-form">
          <div className="view-disease-search">
            <input
              type="text"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              placeholder="Search by name"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>
          <div className="view-disease-search">
            <input
              type="text"
              className={`form-control ${errors.mobile ? "is-invalid" : ""}`}
              placeholder="Search by mobile number"
              value={searchMobile}
              onChange={(e) => setSearchMobile(e.target.value)}
            />
            {errors.mobile && <div className="invalid-feedback">{errors.mobile}</div>}
          </div>
          <div className="view-disease-search">
            <input
              type="text"
              className="form-control"
              placeholder="Search by disease"
              value={searchDisease}
              onChange={(e) => setSearchDisease(e.target.value)}
            />
          </div>
          <div className="view-disease-search">
            <input
              type="text"
              className={`form-control ${errors.report ? "is-invalid" : ""}`}
              placeholder="Search by report"
              value={searchReport}
              onChange={(e) => setSearchReport(e.target.value)}
            />
            {errors.report && <div className="invalid-feedback">{errors.report}</div>}
          </div>
          <div className="view-disease-search">
            <input
              type="date"
              className={`form-control ${errors.date ? "is-invalid" : ""}`}
              placeholder="Search by date"
              value={searchDate}
              onChange={(e) => setSearchDate(e.target.value)}
            />
            {errors.date && <div className="invalid-feedback">{errors.date}</div>}
          </div>
        </div>

        {filteredPatients.length === 0 ? (
          <p className="text-center">No patients found.</p>
        ) : (
          <div className="view-disease-table-container">
            <table className="table table-bordered table-striped view-disease-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Mobile</th>
                  <th>Disease</th>
                  <th>Report</th>
                  <th>Date & Time</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map((patient, index) => (
                  <tr key={index}>
                    <td>{patient.id}</td>
                    <td>{patient.name}</td>
                    <td>{patient.mobile}</td>
                    <td>{patient.disease}</td>
                    <td>{patient.report}</td>
                    <td>{new Date(patient.dateTime).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewPatientdiseage;