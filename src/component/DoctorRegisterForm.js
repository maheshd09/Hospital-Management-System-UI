import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../CSS/DoctorLoginForm.css';
import authServices from '../services/AuthServices';
import { useSnackbar } from './SnackbarContext';

const DoctorRegisterForm = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        userRole: 'DOCTOR'
    });

    const navigate = useNavigate();
    const { showSnackbar } = useSnackbar();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = (e) => {
        e.preventDefault();
        authServices.register(formData)
            .then(res => {
                showSnackbar('Registration successful!', 'success', 5000);
                navigate('/LoginForm'); // Redirect after successful registration
            })
            .catch(err => {
                showSnackbar('Error: ' + err.message, 'error', 5000);
            });
    };

    return (
        <div className="position-relative d-flex justify-content-center align-items-center vh-100">
            {/* Background Video */}
            <video autoPlay loop muted className="position-absolute w-100 h-100" style={{ objectFit: 'cover', zIndex: -1 }}>
                <source src="../" type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            {/* Custom Background Shapes */}
            <div className="position-absolute shape"></div>
            <div className="position-absolute shape"></div>

            <form onSubmit={handleRegister} className="doctor-login-form p-4 xl-w-70 bg-white bg-opacity-25 rounded shadow-lg" style={{ backdropFilter: 'blur(10px)', maxWidth: '400px' }}>
                <h3 className="text-center mb-4">Doctor Registration</h3>

                <div className="mb-3">
                    <label htmlFor="username" className="form-label">Username</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Email or Phone"
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input
                        type="password"
                        className="form-control"
                        placeholder="Password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="userRole" className="form-label">User Role</label>
                    <select
                        className="form-control"
                        id="userRole"
                        name="userRole"
                        value={formData.userRole}
                        onChange={handleChange}
                        required
                    >
                        <option value="DOCTOR">Doctor</option>
                        <option value="ADMIN">Admin</option>
                        <option value="RECEPTIONIST">Receptionist</option>
                    </select>
                </div>

                <button type="submit" className="btn btn-success w-100">Register</button>

                <div className="text-center mt-3">
                    Already have an account? <a href="/LoginForm">Login</a>
                </div>
            </form>
        </div>
    );
};

export default DoctorRegisterForm;