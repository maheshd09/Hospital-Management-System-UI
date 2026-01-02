import React, { useState, useRef } from 'react';
import Cropper from 'react-cropper';
import 'cropperjs/dist/cropper.css';

import "../DoctorCSS/AddDoctorForm.css";
import AppServices from '../services/AppServices';
import { useSnackbar } from '../component/SnackbarContext';
import Select from 'react-select';

const dayOptions = [
  { value: 'SUNDAY', label: 'Sunday' },
  { value: 'MONDAY', label: 'Monday' },
  { value: 'TUESDAY', label: 'Tuesday' },
  { value: 'WEDNESDAY', label: 'Wednesday' },
  { value: 'THURSDAY', label: 'Thursday' },
  { value: 'FRIDAY', label: 'Friday' },
  { value: 'SATURDAY', label: 'Saturday' },
];

const DoctorForm = ({ refreshDoctors }) => {

  const { showSnackbar } = useSnackbar();


  const [doctor, setDoctor] = useState({
    img: '',
    name: '',
    specialties: '',
    degree: '', // Added degree
    contact: '', // Added contact
    address: '', // Added address
    inTime: '',
    outTime: '',
    doctorDays: '',
    status: 'ENABLED',
  });

  const cropperRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDoctor({ ...doctor, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setDoctor({ ...doctor, img: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCrop = () => {
    if (cropperRef.current) {
      const cropper = cropperRef.current.cropper;
      const croppedCanvas = cropper.getCroppedCanvas();
      const croppedImage = croppedCanvas.toDataURL();
      setDoctor({ ...doctor, img: croppedImage });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log('Doctor data:', doctor); 
    // return;
    // Split the doctorDays into a lis

    try {
      const response = await fetch(AppServices.getUrl() + '/doctors', {
        method: 'POST',
        headers: AppServices.getHeaders(),
        body: JSON.stringify(doctor),
      });

      if (response.ok) {
        showSnackbar('Doctor added successfully!', 'success', 5000);
        // alert('Doctor saved successfully');
        setDoctor({
          img: '',
          name: '',
          specialties: '',
          degree: '', // Reset degree
          contact: '', // Reset contact
          address: '', // Reset address
          inTime: '',
          outTime: '',
          doctorDays: '',
          status: 'ENABLED',
        });

        // Call the refreshDoctors function to refresh the doctor list
        // refreshDoctors();
      } else {
        showSnackbar('Failed to add doctor', 'error', 5000);
        // alert('Failed to save doctor');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred while saving the doctor');
    }
  };

  const isFormValid = () => {
    const { img, name, specialties, degree, contact, address, inTime, outTime, doctorDays } = doctor;
    return img && name && specialties && degree && contact && address && inTime && outTime && doctorDays;
  };

  const handleDayChange = (selectedOptions) => {
    setDoctor(prevDoctor => ({
      ...prevDoctor,
      doctorDays: selectedOptions.map((option) => option.value),
    }));
  };

  return (
    <div className='add-doctor-container'>
      <form onSubmit={handleSubmit} className='add-doctor-form'>
        <div className="form-group add-doctor-form-content image-upload">
          <label className='add-doctor-form-label'>
            <span>Image Upload</span>
            <input
              type="file"
              className="form-control add-doctor-form-input"
              name="img"
              onChange={handleFileChange}
              accept="image/*"
            />
          </label>
          {doctor.img && (
            <div className='cropper-container'>
              <Cropper
                src={doctor.img}
                ref={cropperRef}
                aspectRatio={1}
                guides={false}
                className='add-doctor-cropper'
              />
              <button type="button" onClick={handleCrop} className="btn btn-primary mt-3">Crop Image</button>
            </div>
          )}
        </div>
        <div className="form-group add-doctor-form-content">
          <label>
            <span>Name</span>
            <input
              type="text"
              className="form-control"
              name="name"
              value={doctor.name}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            <span>Specialties</span>
            <input
              type="text"
              className="form-control"
              name="specialties"
              value={doctor.specialties}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div className="form-group add-doctor-form-content">
          <label>
            <span>Degree</span>
            <input
              type="text"
              className="form-control"
              name="degree"
              value={doctor.degree}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            <span>Contact</span>
            <input
              type="tel"
              className="form-control"
              name="contact"
              value={doctor.contact}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div className="form-group add-doctor-form-content">
          <label>
            <span>Address</span>
            <textarea
              className="form-control"
              name="address"
              value={doctor.address}
              onChange={handleChange}
              required
            ></textarea>
          </label>
        </div>
        <div className="form-group add-doctor-form-content">
          <label>
            <span>In Time</span>
            <input
              type="time"
              className="form-control"
              name="inTime"
              value={doctor.inTime}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            <span>Out Time</span>
            <input
              type="time"
              className="form-control"
              name="outTime"
              value={doctor.outTime}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div className="form-group add-doctor-form-content">
            <label >Available doctorDays
            <Select
              isMulti
              options={dayOptions}
              value={dayOptions.filter(option => doctor.doctorDays.includes(option.value))}
              onChange={handleDayChange}
              placeholder="Select doctorDays..."
              className="basic-multi-select p-2"
              menuPlacement="top"
              classNamePrefix="select"
            />
            </label>
          <label className='flex-grow-1'>
            Status:
            <select
              name='status'
              value={doctor.status}
              className="form-control"
              onChange={handleChange}
              required
            >
              <option value="">Select Status</option>
              <option value="ENABLED">Active</option>
              <option value="DISABLED">Inactive</option>
            </select>
          </label>
        </div>
        <button type="submit" className="btn btn-primary mt-3" disabled={!isFormValid()}>Save</button>
      </form>
    </div>
  );
};

export default DoctorForm;