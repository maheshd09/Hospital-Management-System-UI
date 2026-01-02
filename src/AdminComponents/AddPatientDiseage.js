import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Bootstrap styles
import "../DoctorCSS/AddPatient.css"; // Custom CSS
import axios from 'axios'; // For API requests
import AppServices from '../services/AppServices';
import { useSnackbar } from '../component/SnackbarContext';

function AddPatientDisease() {
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [disease, setDisease] = useState('');
  const [report, setReport] = useState(''); // Replace payment with report
  const [dateTime, setDateTime] = useState('');

  const [alertMessage, setAlertMessage] = useState('');
  const [alertVisible, setAlertVisible] = useState(false);
  const [formValid, setFormValid] = useState(false);
  const { showSnackbar }  = useSnackbar();

  // Validation functions
  const validateDisease = (disease) => /^[a-zA-Z\s]+$/.test(disease);
  const validateReport = (report) => report.trim() !== ''; // Ensure report is not empty
  const validateDateTime = (dateTime) => !isNaN(Date.parse(dateTime));
  

  // Function to show alert with an error message
  const showAlert = (message) => {
    setAlertMessage(message);
    setAlertVisible(true);

    // Hide alert after 2 seconds
    setTimeout(() => {
      setAlertVisible(false);
    }, 2000);
  };

  // Fetch patients from the database when the component mounts
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await axios.get(AppServices.getUrl() + '/patients', { headers: AppServices.getHeaders() });
        setPatients(response.data);
      } catch (error) {
        console.error('Error fetching patients:', error);
      }
    };

    fetchPatients();
  }, []);

  // Filter patients by name as the user types
  const handleSearch = (e) => {
    setMobile('');
    setFilteredPatients([]);
    console.log(mobile);
    const query = e.target.value.toLowerCase();
    setName(query);

    if (query) {
      const filtered = patients.filter((patient) =>
        patient.name.toLowerCase().includes(query)
      );
      setFilteredPatients(filtered);
    } else {
      setFilteredPatients([]);
    }
  };

  // Auto-select patient and fill in their details when an option is selected
  const handleSelectPatient = (patient) => {
    setSelectedPatientId(patient.id);
    setName(patient.name);
    setMobile(patient.contact || patient.mobile);
    setFilteredPatients([]);

    setFormValid(
      patient.id &&
      validateDisease(disease) &&
      validateReport(report) &&
      validateDateTime(dateTime)
    );
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log(mobile);
    // Ensure the required data is present
    if (!selectedPatientId || !disease || !report || !dateTime) {
      showAlert('Please fill out all the fields before submitting.');
      return;
    }
    if (!name || !mobile) {
      showAlert('Enter a valid user.');
      return;
    }

    const patientData = {
      patientId: selectedPatientId,
      disease,
      report, // Replace payment with report
      dateTime: new Date(dateTime).toISOString(),
      name,
      mobile,
    };

    console.log("Patient Data Being Sent:", patientData);

    try {
      const response = await axios.post(AppServices.getUrl() + '/patientdisease', patientData, { headers: AppServices.getHeaders() });

      console.log('Patient disease added:', response.data);
      showSnackbar('Patient disease added successfully!','success', 5000);

      setAlertMessage('Patient disease added successfully!');
      setAlertVisible(true);
    } catch (error) {
      console.error('Error adding patient disease:', error);
      showSnackbar('Error adding patient disease.','error', 5000);
      showAlert('Error adding patient disease.');
    }
  };

  // Check form validity
  useEffect(() => {
    const isValid =
      selectedPatientId &&
      validateDisease(disease) &&
      validateReport(report) &&
      validateDateTime(dateTime);

    setFormValid(isValid);
  }, [selectedPatientId, disease, report, dateTime]);

  return (
    <div className="add-patient-container pt-4">
      <form className="add-patient-form" onSubmit={handleSubmit}>
        <h1 className="text-center">Add Patien Disease</h1>

        {/* Alert Message */}
        {alertVisible && (
          <div className="alert alert-danger text-center" role="alert">
            {alertMessage}
          </div>
        )}

        {/* Search and Select Patient */}
        <div className="row mb-3">
          <div className="col-md-6">
            <label>Enter Name & select patient:</label>
            <input
              type="text"
              className="form-control"
              placeholder="Search patient by name"
              value={name}
              onChange={handleSearch}
            />
            {filteredPatients.length > 0 ? (
              <div className="dropdown-menu show mt-2 w-100">
                {filteredPatients.map((patient) => (
                  <span
                    key={patient.id}
                    className="dropdown-item"
                    onClick={() => handleSelectPatient(patient)}
                  >
                    {patient.name} (ID: {patient.id})
                  </span>
                ))}
              </div>
            ) : name && !selectedPatientId && (
              <div className="dropdown-menu show mt-2 w-100">
                <p className="dropdown-item">No patients found</p>
              </div>
            )}
          </div>
          <div className="col-md-6">
            <label>Mobile:</label>
            <input
              type="tel"
              className="form-control"
              placeholder="Mobile number"
              value={mobile}
              readOnly
            />
          </div>
        </div>

        {/* Disease and Report */}
        <div className="row mb-3">
          <div className="col-md-6">
            <label>Disease:</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter disease"
              required
              value={disease}
              onChange={(e) => setDisease(e.target.value)}
              onBlur={() => {
                if (!validateDisease(disease)) {
                  showAlert('Enter a valid disease (only alphabets).');
                }
              }}
            />
          </div>
          <div className="col-md-6">
            <label>Add Report:</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter report details"
              required
              value={report}
              onChange={(e) => setReport(e.target.value)}
              onBlur={() => {
                if (!validateReport(report)) {
                  showAlert('Report cannot be empty.');
                }
              }}
            ></input>
          </div>
        </div>

        {/* Date and Time */}
        <div className="row mb-3">
          <div className="col-md-12">
            <label>Date and Time:</label>
            <input
              type="datetime-local"
              className="form-control"
              required
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
              onBlur={() => {
                if (!validateDateTime(dateTime)) {
                  showAlert('Enter a valid date and time.');
                }
              }}
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={!formValid}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default AddPatientDisease;