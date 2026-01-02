import React, { useEffect, useState } from "react";
import axios from "axios";
import "../DoctorCSS/DashboardOverview.css";
import AppServices from "../services/AppServices";

function DashboardOverview() {
  const [appointmentsCount, setAppointmentsCount] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);
  const [patientsCount, setPatientsCount] = useState(0);
  const [approvalsCount, setApprovalsCount] = useState(0);

  // Separate states for each popup
  const [patientsPopup, setPatientsPopup] = useState(false);
  const [appointmentsPopup, setAppointmentsPopup] = useState(false);
  const [approvalsPopup, setApprovalsPopup] = useState(false);

  const [popupData, setPopupData] = useState([]);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const appointmentsResponse = await axios.get(
          AppServices.getUrl() + "/appointments",
          { headers: AppServices.getHeaders() }
        );
        setAppointmentsCount(appointmentsResponse.data.length);
        console.log(appointmentsResponse);
        const patientsResponse = await axios.get(
          AppServices.getUrl() + "/patients",
          { headers: AppServices.getHeaders() }
        );
        setPatientsCount(patientsResponse.data.length);

        // const approvalsResponse = await axios.get(
        //   AppServices.getUrl() + "/approvals",
        //   { headers: AppServices.getHeaders() }
        // );
        setApprovalsCount(appointmentsResponse.data.filter((app)=>app.status === "CONFIRMED").length);
        setPendingCount(appointmentsResponse.data.filter((app)=>app.status === "PENDING").length);
      } catch (err) {
        console.error("Error fetching counts:", err);
      }
    };

    fetchCounts();
  }, []);

  const handlePatientsClick = async () => {
    try {
      const response = await axios.get(AppServices.getUrl() + "/patients", {
        headers: AppServices.getHeaders(),
      });
      setPopupData(response.data);
      setPatientsPopup(true); // Show patients popup
    } catch (err) {
      console.error("Error fetching patients:", err);
    }
  };

  const handleAppointmentsClick = async () => {
    try {
      const response = await axios.get(AppServices.getUrl() + "/appointments", {
        headers: AppServices.getHeaders(),
      });
      setPopupData(response.data);
      setAppointmentsPopup(true); // Show appointments popup
    } catch (err) {
      console.error("Error fetching appointments:", err);
    }
  };

  const handlePendingAppointmentsClick = async () => {
    try {
      const response = await axios.get(AppServices.getUrl() + "/appointments", {
        headers: AppServices.getHeaders(),
      });
      setPopupData(response.data.filter((app) => app.status === "PENDING"));
      setAppointmentsPopup(true); // Show appointments popup
    } catch (err) {
      console.error("Error fetching appointments:", err);
    }
  };

  const handleApprovalsClick = async () => {
    try {
      const response = await axios.get(AppServices.getUrl() + "/appointments", {
        headers: AppServices.getHeaders(),
      });
      setPopupData(response.data.filter((app) => app.status === "CONFIRMED"));
      setApprovalsPopup(true); // Show approvals popup
    } catch (err) {
      console.error("Error fetching approvals:", err);
    }
  };

  const closePopup = () => {
    setPatientsPopup(false);
    setAppointmentsPopup(false);
    setApprovalsPopup(false);
    setPopupData([]);
  };

  return (
    <div className="dashboard-overview">
      <h1 className="dashboard-title">Dashboard Overview</h1>
      <p className="dashboard-welcome">Welcome to the Receptionist Dashboard!</p>
      <div className="dashboard-stats">
        <div className="stat-card" onClick={handlePatientsClick}>
          <h2 className="stat-number">{patientsCount}</h2>
          <p className="stat-label">Patients Registered</p>
        </div>
        <div className="stat-card" onClick={handlePendingAppointmentsClick}>
          <h2 className="stat-number">{pendingCount}</h2>
          <p className="stat-label">Pending Appointments</p>
        </div>
        <div className="stat-card" onClick={handleApprovalsClick}>
          <h2 className="stat-number">{approvalsCount}</h2>
          <p className="stat-label">Approvals</p>
        </div>
      </div>

      {/* Patients Popup */}
      {patientsPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <button className="popup-close" onClick={closePopup}>
              ✖
            </button>
            <h2>All Patients</h2>
            <div className="popup-table">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Contact</th>
                    <th>Gender</th>
                  </tr>
                </thead>
                <tbody>
                  {popupData.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.age}</td>
                      <td>{item.contact}</td>
                      <td>{item.gender}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Appointments Popup */}
      {appointmentsPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <button className="popup-close" onClick={closePopup}>
              ✖
            </button>
            <h2>Pending Appointments</h2>
            <div className="popup-table">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Patient Name</th>
                    <th>Date</th>
                    <th>TimeSlot</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {popupData.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.date}</td>
                      <td>{item.timeSlot}</td>
                      <td>{item.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Approvals Popup */}
      {approvalsPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <button className="popup-close" onClick={closePopup}>
              ✖
            </button>
            <h2>Approvals</h2>
            <div className="popup-table">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Date</th>
                    <th>TimeSlot</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {popupData.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.date}</td>
                      <td>{item.timeSlot}</td>
                      <td>{item.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DashboardOverview;