import React, { useState, useEffect } from 'react';
import '../CSS/Header.css';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import medicareLogo from '../assets/Medicare..png';
import AppServices from "../services/AppServices";
import axios from 'axios';
import { useSnackbar } from './SnackbarContext';

const Header = ({ isMainMenuOpen, setisMainMenuOpen, scollTODoctor, scrollToWhyChoose, scollTOPackage, scrollToServices, scrollToAboutUs, scrollToFooter, MobileMenuCloseFunc }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [nextThreeDates, setNextThreeDates] = useState([]);
  const { showSnackbar } = useSnackbar();
  const location = useLocation();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const toggleDropdown = (status) => {
    setIsDropdownOpen(status);
  };
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    console.log('Menu button clicked, isMenuOpen:', isMenuOpen);
  };
  const [scrollLeft, setScrollLeft] = useState(0);

  const toggleMainMenu = () => {
    setIsMenuOpen(false);
    setisMainMenuOpen(!isMainMenuOpen);
    console.log('Menu button clicked, isMainMenuOpen:', isMainMenuOpen);
  };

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

  const navigate = useNavigate();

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

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden"; // Disable scrolling
    } else {
      document.body.style.overflow = "auto"; // Enable scrolling
    }

    // Cleanup when the component unmounts
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);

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

  const handleNavigationAndScroll = (path, scrollFunc) => {
    if (location.pathname === path) {
      // If already on the desired page, scroll to the section
      scrollFunc();
    } else {
      // Navigate to the desired page
      navigate(path);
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
    <header className="header" onClick={MobileMenuCloseFunc}>
      <div className="header-main px-4">
        <div className="logo">
          {/* <a href="#">   */}
          <img src={medicareLogo} alt="Medicare Logo" className="logo-image" />
          <Link to="/" className='hospital-name'><div className="p-3 hospital-title">Medicare</div></Link>
        </div>

        <nav className="main-nav">

          <ul className="nav-list">
            <div className="headerspace d-flex">
              <li onClick={() => handleNavigationAndScroll('/', scrollToWhyChoose)}><a href="#">Home</a></li>

              {/* <li><a href="#" onClick={scollTOPackage}>Health Packages</a></li> */}
              <li onClick={() => handleNavigationAndScroll('/', scollTODoctor)}><a href="#">Doctors</a></li>
              <li onClick={() => navigate('/healthInsurance')}><a href="#">Health Insurance</a></li>
              <li onClick={() => handleNavigationAndScroll('/', scrollToAboutUs)}><a href="#">About</a></li>
              <li onClick={() => handleNavigationAndScroll('/', scrollToFooter)}><a href="#">Contact Us</a></li>
              <li className='p-1'>
                <button className="appointment btn btn-success p-1 m-2 me-0" onClick={() => setIsModalOpen(true)}>
                  Book Appointment
                </button>
              </li>
              <li className='px-1'>
                <button className="appointment btn btn-danger px-4 m-2" onClick={() => navigate('/LoginForm')}>
                  Login
                </button>
              </li>
            </div>
          </ul>
        </nav>



        <div className='mmi-container'>
          <div className="mobile-menu-icon" onClick={toggleMainMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
          {isMainMenuOpen && (
            <div className="mobile-menu">
              <nav className="mobile-nav">
                <ul>
                  <li onClick={scrollToWhyChoose}><a href="#">Home</a></li>
                  <li onClick={scrollToAboutUs}><a href="#">About</a></li>
                  <li onClick={scrollToFooter}><a href="#">Contact Us</a></li>
                  {/* <li><a href="#" onClick={scollTOPackage}>Health Packages</a></li> */}
                  <li onClick={scollTODoctor}><a href="#">Doctors</a></li>
                  <li className='mobile-menu-appointment-btn-list p-0'>
                    <div className="mobile-menu-appointment btn btn-success p-1 " onClick={() => setIsModalOpen(true)}>
                      Book Appointment
                    </div>
                  </li>
                  <li className='mobile-menu-appointment-btn-list p-0'>
                    <div className="mobile-menu-appointment btn btn-danger p-1 " onClick={() => navigate('/DoctorLoginForm')}>
                      Login
                    </div>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </div>

        {isModalOpen && (
          <div className="modal-overlay p-4">
            <div className="modal-content-header">
              <h2 className="modal-title fw-bold pt-4">Book Appointment</h2>
              <hr className='m-0 mb-4' />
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


                {/* Date and Time Picker */}
                {/* <div className="form-group">
                  <label htmlFor="dateTime" className='text-start' >Select Date and Time</label>
                  <input
                    type="datetime-local"
                    id="dateTime"
                    name="dateTime"
                    value={formData.dateTime}
                    onChange={handleInputChange}
                    required
                  />
                </div> */}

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

                {/* Patient Information */}
                {/* {formData.availableDay && timeSlots.length > 0 && (
                  <>
                    <div className="form-group">
                      <label htmlFor="name" className='text-start'>Patient Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name} // Use "name" for patient name
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="description" className='text-start'>Description</label>
                      <textarea id="description" name="description" value={formData.description} onChange={handleInputChange} required />
                    </div>

                    <div className="form-group">
                      <label htmlFor="mobileNumber" className='text-start'>Mobile Number</label>
                      <input type="text" id="mobileNumber" name="mobileNumber" value={formData.mobileNumber} onChange={handleInputChange} required />
                    </div>

                    <div className="form-group">
                      <label htmlFor="dateTime" className='text-start' >Select Date and Time</label>
                      <input
                        type="datetime-local"
                        id="dateTime"
                        name="dateTime"
                        value={formData.dateTime}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </>
                )} */}

                <div className="modal-actions">
                  <button type="submit" className="btn btn-primary">Submit</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </header>
  );
};

export default Header;