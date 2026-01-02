import React, { useEffect, useState } from "react";
import AppServices from "../../services/AppServices";
import { Link } from "react-router-dom";
import "./appoinmentsCSS/Appointment.css";
import { useSnackbar } from "../SnackbarContext";

const Appointment = () => {
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const { showSnackbar } = useSnackbar(); 
  // Fetch appointments from the server
  const fetchAppointments = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await AppServices.getAllAppointments();
      setAppointments(response);
      setFilteredAppointments(response);
    } catch (err) {
      setError("There was an error fetching the appointments.");
    } finally {
      setLoading(false);
    }
  };

  // Search functionality
  const handleSearch = (event) => {
    const query = event.target.value.toLowerCase();
    setSearchQuery(query);
    setFilteredAppointments(
      appointments.filter((appointment) =>
        appointment.name?.toLowerCase().includes(query)
      )
    );
  };

  // Delete an appointment
  const deleteAppointment = async (appointmentId) => {
    try {
      await AppServices.deleteAppointment(appointmentId);
      fetchAppointments();
    } catch (err) {
      console.error("Error deleting appointment:", err);
    }
  };

  // Update the status of an appointment
  const updateAppointmentStatus = async (appointmentId, status) => {
    console.log("Updating appointment status:", appointmentId, status);
    try {
      await AppServices.updateAppointmentStatus(appointmentId, { status });
      fetchAppointments();
      showSnackbar("Appointment status updated successfully.", 'success', 5000);
    } catch (err) {
      console.error("Error updating appointment status:", err);
      showSnackbar("Error updating the status.", 'error', 5000);
      setError("Error updating the status.");
    }
  };

  // Show modal with full appointment details
  const showDetails = (appointment) => {
    setSelectedAppointment(appointment);
    setShowModal(true);
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setSelectedAppointment(null);
  };

  // Fetch the appointments on initial render
  useEffect(() => {
    fetchAppointments();
  }, []);

  if (loading) return <p>Loading appointments...</p>;
  if (error) return <p className="error-message">{error}</p>;

  return (
    <div className="m-2 mt-4">
      <h1>Appointments List</h1>

      {/* Search Bar */}
      <div className="search-bar mt-4 mb-4">
        <input
          type="text"
          placeholder="Search by name..."
          className="form-control"
          value={searchQuery}
          onChange={handleSearch}
        />
      </div>

      <div className="container-fluid mt-5">
        <div className="row">
          <div className="col-md-12">
            <table className="table table-striped table-hover">
              <thead>
                <tr>
                  <th scope="col">Id</th>
                  <th scope="col">name</th>
                  <th scope="col">Mobile Number</th>
                  <th scope="col">Date</th>
                  <th scope="col">TimeSlot</th>
                  <th scope="col">Description</th>
                  <th scope="col">Doctor</th>
                  <th scope="col">Status</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.length > 0 ? (
                  filteredAppointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <th scope="row">{appointment.id}</th>
                      <td>{appointment.name}</td>
                      <td>{appointment.mobileNumber}</td>
                      <td>{appointment.date}</td>
                      <td>{appointment.timeSlot}</td>
                      <td>{appointment.description}</td>
                      <td>{appointment.doctor}</td>
                      <td>{appointment.status}</td>
                      <td>
                        <select
                          className="form-select"
                          value={appointment.status}
                          onChange={(e) => updateAppointmentStatus(appointment.id, e.target.value)}
                        >
                          <option value="PENDING">Pending</option>
                          <option value="CONFIRMED">Completed</option>
                          <option value="CANCELLED">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" className="text-center">
                      No appointments found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal for Appointment Details */}
      {showModal && selectedAppointment && (
        <div className="modal" style={{ display: "block" }}>
          <div className="modal-content">
            <span className="close" onClick={closeModal}>
              &times;
            </span>
            <h2>Appointment Details</h2>
            <p><strong>Title:</strong> {selectedAppointment.title}</p>
            <p><strong>DateTime:</strong> {selectedAppointment.dateTime}</p>
            <p><strong>Description:</strong> {selectedAppointment.description}</p>
            <p><strong>Mobile Number:</strong> {selectedAppointment.mobileNumber}</p>
            <p><strong>Doctor:</strong> {selectedAppointment.doctor}</p>
            <p><strong>Status:</strong> {selectedAppointment.status}</p>
            {/* Display history or other details here */}
            <h4>Appointment History:</h4>
            <ul>
              {selectedAppointment.history && selectedAppointment.history.length > 0 ? (
                selectedAppointment.history.map((entry, index) => (
                  <li key={index}>
                    <strong>{entry.date}:</strong> {entry.status} by {entry.updatedBy}
                  </li>
                ))
              ) : (
                <li>No history available.</li>
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointment;