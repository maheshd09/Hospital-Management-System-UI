import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../appointment/appoinmentsCSS/AppoinmentAdd.css"; // Custom styles
import axios from "axios";
import AppServices from "../../services/AppServices";
import { useSnackbar } from "../SnackbarContext";

const AppointmentsAdd = () => {
 
  const [nextThreeDates, setNextThreeDates] = useState([]);
  const { showSnackbar } = useSnackbar();

  const [formData, setFormData] = useState({
    specialty: '',
    doctor: '',
    availableDay: '',
    timeSlot: '',
    name: '', // Patient name field
    description: '',
    date: '',
    mobileNumber: ''
  });

  const generateTimeSlots = () => {
    return [
      "9:00 AM - 11:00 AM",
      "11:00 AM - 1:00 PM",
      "3:00 PM - 5:00 PM",
    ];
  };

  const [specialties, setSpecialties] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [availableDays, setAvailableDays] = useState([]);
  const [timeSlots, setTimeSlots] = useState([]);

  // Fetching specialties and doctors data from API
  useEffect(() => {
    axios.get(AppServices.getUrl() + '/doctors/lightly')
      .then(response => {
        const doctorsData = response.data;
        const uniqueSpecialties = [...new Set(doctorsData.map(doc => doc.specialties))];
        console.log(doctorsData);
        setSpecialties(uniqueSpecialties);
        setDoctors(doctorsData);
      })
      .catch(error => {
        console.error("Error fetching doctors:", error);
        // alert("There was an error fetching the doctor data. Please try again later.");
      });
  }, []);

  // Fetching time slots when a doctor and day are selected
  useEffect(() => {
    if (formData.doctor && formData.availableDay) {
      const selectedDoctor = doctors.find(doc => doc.name === formData.doctor);
      if (selectedDoctor) {
        setTimeSlots([selectedDoctor.inTime, selectedDoctor.outTime]); // Directly set in-time and out-time
      }
    } else {
      setTimeSlots([]);
    }
  }, [formData.doctor, formData.availableDay]);

    // Cleanup when the component unmounts

  useEffect(() => {
    if (formData.doctor && formData.availableDay) {
      const selectedDoctor = doctors.find((doc) => doc.name === formData.doctor);
      if (selectedDoctor) {
        setTimeSlots(generateTimeSlots()); // Use the generated time slots
      }
    } else {
      setTimeSlots([]);
    }
  }, [formData.doctor, formData.availableDay]);

  // Handling input changes and form resets
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    console.log("name:", name, "value:", value, "formData:", formData);

    if (name === "specialty") {
      const filtered = doctors.filter(doc => doc.specialties === value);
      setFilteredDoctors(filtered);
      setFormData(prev => ({ ...prev, doctor: '', availableDay: '', timeSlot: '', date: '' }));
      setAvailableDays([]);
      setTimeSlots([]);
    }

    if (name === "doctor") {
      const selectedDoctor = doctors.find(doc => doc.name === value);
      console.log("Selected Doctor:", selectedDoctor);
      setAvailableDays(selectedDoctor ? selectedDoctor.doctorDays : []);
      setTimeSlots([]);  // Clear time slots when doctor changes
      setFormData(prev => ({ ...prev, availableDay: '', timeSlot: '', description: '', date: '' }));
    }

    if (name === "availableDay") {
      console.log("Selected Available:", formData);
      // return;
      const dates = getNextThreeDates(value);
      setNextThreeDates(dates);
      console.log("Next three dates:", dates);
      console.log("Selected Available Day:", formData.availableDay);
      setFormData(prev => ({ ...prev, date: '' }));
    }

    if (name === "date") {
      console.log("Selected Available:", formData);
      // return;
      setFormData(prev => ({ ...prev, timeSlot: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    // return;
    // Assuming your backend API endpoint is as follows:
    const apiUrl = "http://localhost:8084/api/appointments";

    try {
      const response = await axios.post(apiUrl, formData);

      if (response) {
        const result = response;
        console.log("Appointment saved successfully:", result);
        showSnackbar('Appointment added successfully!', 'success', 5000);
      } else {
        console.error("Failed to save appointment:", response.statusText);
        showSnackbar('Error: Could not save appointment. Please try again.', 'error', 5000);
      }
    } catch (error) {
      console.error("Error submitting appointment:", error);
      alert("Error: Could not connect to the server. Please try again later.");
    }
  };

  const getNextThreeDates = (dayOfWeek) => {
    const today = new Date();
    const dayNumberMap = {
      SUNDAY: 0,
      MONDAY: 1,
      TUESDAY: 2,
      WEDNESDAY: 3,
      THURSDAY: 4,
      FRIDAY: 5,
      SATURDAY: 6,
    };

    const targetDay = dayNumberMap[dayOfWeek];
    const dates = [];

    // Start from tomorrow
    let currentDate = new Date(today);

    while (dates.length < 2) {
      if (currentDate.getDay() === targetDay) {
        // Format date as dd-mm-yyyy
        const formattedDate = currentDate.toLocaleDateString('en-GB');
        dates.push(formattedDate);
      }
      currentDate.setDate(currentDate.getDate() + 1); // move to next day
    }

    return dates;
  };



  return (
    <div className="my-5 bg-white shadow-sm rounded-3 m-4 p-2">
      <h1 className="text-center mt-5">Book Appointment</h1>
      <div className="appointments-add-container">
        <div className="card-container">
          <div className="form-container p-4">
            <form onSubmit={handleSubmit}>

              <div className='form-row'>
                <div className="form-group flex-grow-1">
                  <label htmlFor="name" className='text-start'>Patient Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className=''
                    value={formData.name} // Use "name" for patient name
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group flex-grow-1">
                  <label htmlFor="mobileNumber" className='text-start'>Mobile Number</label>
                  <input type="text" id="mobileNumber" name="mobileNumber" className='' value={formData.mobileNumber} onChange={handleInputChange} required />
                </div>



              </div>

              <div className="form-group">
                <label htmlFor="description" className='text-start'>Description</label>
                <textarea id="description" name="description" value={formData.description} onChange={handleInputChange} required />
              </div>

              {/* Select Specialty */}
              <div className='form-row mt-3'>
                <div className="form-group flex-grow-1">
                  <label htmlFor="specialty">Select Specialty</label>
                  <select id="specialty" name="specialty" value={formData.specialty} onChange={handleInputChange} required>
                    <option value="">-- Select Specialty --</option>
                    {specialties.map((specialty, index) => (
                      <option key={index} value={specialty}>{specialty}</option>
                    ))}
                  </select>
                </div>

                {/* Select Doctor */}
                <div className="form-group flex-grow-1">
                  <label htmlFor="doctor">Select Doctor</label>
                  <select id="doctor" name="doctor" value={formData.doctor} onChange={handleInputChange} required>
                    <option value="">-- Select Doctor --</option>
                    {filteredDoctors.map((doctor) => (
                      <option key={doctor.id} value={doctor.name}>{doctor.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className='form-row'>
                {/* Select Available Day */}
                <div className="form-group flex-grow-1">
                  <label htmlFor="availableDay">Select Available Day</label>
                  <select id="availableDay" name="availableDay" className="" value={formData.availableDay} onChange={handleInputChange} required>
                    <option value="">-- Select Available Day --</option>
                    {availableDays.map((day, index) => (
                      <option key={index} value={day}>{day}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className='form-row'>
                {formData.availableDay && (
                  <div className="form-group flex-grow-1">
                    <label>Available Dates</label>
                    <select className="form-control" name="date" onChange={handleInputChange} required>
                      <option value="">-- Select Date --</option>
                      {nextThreeDates.map((date, index) => (
                        <option key={index} value={date}>
                          {date}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="form-row">
                {formData.availableDay && timeSlots.length > 0 && (
                  <div className="form-group flex-grow-1">
                    <label>Available Time Slots</label>
                    <select
                      className="form-control"
                      name="timeSlot"
                      value={formData.timeSlot}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">-- Select Time Slot --</option>
                      {timeSlots.map((slot, index) => (
                        <option key={index} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="modal-actions">
                <button type="submit" className="btn btn-success w-100">Submit</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentsAdd;