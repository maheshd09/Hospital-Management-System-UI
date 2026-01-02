import { faBars } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import "../DoctorCSS/Navbar.css";
import { FaRegUserCircle } from 'react-icons/fa';
import UserStorageService from '../services/UserStorageService';

function Navbar({ changeSideNavStatus }) {

    const navigate = useNavigate();

    const [isExpandedUser, setIsExpandedUser] = useState(false);

    const expandedUserFunc = () => {
        setIsExpandedUser(prev => !prev);
    }

    const closeModal = () => {
        setIsExpandedUser(prev => !prev);
    }

    const handleLogout = () => {
        UserStorageService.signOut();
        navigate('/');
    }

    return (
        <>
            <nav className="navbar navbar-expand navbar-dark  px-2" style={{ height: "60px" }}>
                <div className="nav-container">
                    <div className="side-nav-button p-2 me-3 text-light d-lg-none">
                        <FontAwesomeIcon icon={faBars} onClick={() => { changeSideNavStatus(); console.log('hi'); }} />
                    </div>

                    <div className="nav-name-routes">
                        <Link to="#" className="navbar-brand px-2">
                            RECEPTIONIST DASHBOARD
                        </Link>
                    </div>
                    <div className='user-icon'>
                        <a onClick={expandedUserFunc}>
                            <i className="fa-regular fa-circle-user" ></i>
                        </a>
                        {isExpandedUser && (
                            <div className='user-info-popup'>
                                <button
                                    id="modal-close-btn"
                                    className="btn-close position-absolute top-0 start-0 mt-2 ms-2"
                                    style={{color:"white"}}
                                    aria-label="Close"
                                    onClick={closeModal}
                                ></button>
                                <div className='usericon-div'>
                                    <FaRegUserCircle className="popup-icon" />
                                </div>
                                <div className="popup-container">
                                    <div className="popup-box">
                                        <p>Welcome, {UserStorageService.getUserName() ?? "user"}</p>
                                        <ul>
                                            <li>Profile</li>
                                            <li>Settings</li>

                                        </ul>

                                    </div>
                                        <button className='logout-btn' onClick={() => handleLogout()}>
                                            Logout
                                        </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar;
