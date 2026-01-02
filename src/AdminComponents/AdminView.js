import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import { Route, Routes } from 'react-router-dom';
import SideNavContent from './SideNavContent';
import DashboardOverview from './DashboardOverview';
import AddPatient from './AddPatient';
// import CreateAppointment from '../DoctorComponents/CreateAppointment';
import AddEnquiry from './AddEnquiries';
import AllPatients from './AllPatients';
import Room from '../RoomComponents/Rooms';
import AppointmentsAdd from '../component/appointment/AppointmentsAdd';
import AppointmentViewById from '../component/appointment/AppointmentViewById';
import Appointment from '../component/appointment/Appointment';
import AppointmentUpdate from '../component/appointment/AppointmentUpdate';
import UserStorageService from '../services/UserStorageService';
import ServiceForm from '../component/AddServiceForm';
import { RiMicroscopeLine } from "react-icons/ri";
import { MdHealthAndSafety } from "react-icons/md";
import { FaHeartbeat } from "react-icons/fa";
import "../DoctorCSS/DoctorView.css";
import ViewServices from './ViewService';
import AddDoctorForm from "./AddDoctorForm"
import DoctorInfo from "./DoctorInfo";
import ViewPatientDise from './ViewPatientdiseage'
import AllPatientDise from './AddPatientDiseage'
import EnabledDoctors from './EnabledDoctors'
import Roomhistory from '../RoomComponents/ViewBedHistory'
import ViewLiveBed from '../RoomComponents/ViewLiveBed'
import doc1 from '../assets/img/doc1.jpg';
import doc2 from '../assets/img/doc2.jpg';
import doc3 from '../assets/img/doc3.jpg';
import doc4 from '../assets/img/doc4.jpg';
import doc5 from '../assets/img/doc5.jpg';
import doc6 from '../assets/img/doc6.jpg';
import PageNotFound from '../component/pagenotfound/PageNotFound';
import ViewEnquiry from './ViewEnquiry';
import BillingReportPage from './BillingReportPage';
import authServices from '../services/AuthServices';
import BillingReportViewPage from './BillingReportViewPage';

function AdminView() {
    const [sideNavStatus, setSideNavStatus] = useState(false);
    const [isTokenInvalid, setIsTokenInvalid] = useState(false);


    const subpatient = [
      { number: '1', name: 'Add patient', icon: 'fas fa-user-plus', url: '/AdminDashboard/add-patient', isSubitem: false },
      { number: '2', name: 'view-patient-info', icon: 'fas fa-user-circle', url: '/AdminDashboard/AllPatient' },
      { number: '3', name: 'add-patient-desa', icon: 'fas fa-notes-medical', url: '/AdminDashboard/AllPatientDise' },
      { number: '4', name: 'view-patient-desa', icon: 'fas fa-clipboard-list', url: '/AdminDashboard/viewPatientDise' },
  ];
  
  const subappointment = [
      { number: '4', name: 'Create Appointment', icon: 'far fa-calendar-plus', url: '/AdminDashboard/create-appointment' },
      { number: '5', name: 'View-Appointment', icon: 'far fa-calendar-alt', url: '/AdminDashboard/list-appointment' },
  ];
  
  const subservice = [
      { number: '1', name: 'Create Service', icon: 'fas fa-tools', url: '/AdminDashboard/create-service' },
      { number: '2', name: 'View Service', icon: 'fas fa-concierge-bell', url: '/AdminDashboard/view-service' },
  ];
  
  const subdoctor = [
      { number: '1', name: 'Add Doctor', icon: 'fas fa-user-md', url: '/AdminDashboard/add-doctor' },
      { number: '2', name: 'View Doctor', icon: 'fas fa-stethoscope', url: '/AdminDashboard/view-doctor' },
      { number: '4', name: 'View Active Doctor', icon: 'fas fa-user-check', url: '/AdminDashboard/view-active-doctor' },
  ];
  
  const subroom = [
      { number: '1', name: 'Add Room', icon: 'fas fa-bed', url: '/AdminDashboard/add-room' },
      { number: '2', name: 'View live Room', icon: 'fas fa-procedures', url: '/AdminDashboard/view-live-bed' },
      { number: '3', name: 'View Room History', icon: 'fas fa-history', url: '/AdminDashboard/view-room-history' },
  ];

  const subbill = [
      { number: '1', name: 'Add Bill Report', icon: 'fas fa-file-invoice-dollar', url: '/AdminDashboard/billing-report' },
      { number: '2', name: 'View Bill Report', icon: 'fas fa-eye', url: '/AdminDashboard/view-bill-report' },
  ];
  
  const [menuItems, setMenuItems] = useState([
      { number: '1', name: 'dashboard', icon: 'fas fa-tachometer-alt', url: '/AdminDashboard', isSubitem: false },
      { number: '2', name: 'patient', icon: 'fas fa-user-friends', url: '/AdminDashboard/add-patient', isSubitem: true, subitem: subpatient, isExpanded: false },
      { number: '4', name: 'Appointment', icon: 'far fa-clock', url: '/AdminDashboard/create-appointment', isSubitem: true, subitem: subappointment, isExpanded: false },
      { number: '5', name: 'view Enquiries', icon: 'fas fa-question', url: '/AdminDashboard/AddEnquiry', isSubitem: false },
      { number: '6', name: 'room', icon: 'fas fa-door-open', url: '/AdminDashboard/room', isSubitem: true, subitem: subroom, isExpanded: false },
      { number: '7', name: 'Billing Report', icon: 'fas fa-file-medical-alt', url: '/AdminDashboard/billing-report', isSubitem: true, subitem: subbill, isExpanded: false },
      // { number: '7', name: 'Service', icon: 'fas fa-concierge-bell', url: '/AdminDashboard/room', isSubitem: true, subitem: subservice, isExpanded: false },
      { number: '8', name: 'Doctors', icon: 'fas fa-user-nurse', url: '/AdminDashboard/doctor', isSubitem: true, subitem: subdoctor, isExpanded: false },

  ]);
  
    
    const toggleSubmenu = (number) => {
        setMenuItems((prevItems) =>
            prevItems.map((item) =>
                item.number === number ? { ...item, isExpanded: !item.isExpanded } : item
            )
        );
    };
    
    const changeSideNavStatus = () => {
        setSideNavStatus(!sideNavStatus);
        console.log(sideNavStatus);
    };
    
   
    const [doctors, setDoctors] = useState([
        {
          img: doc1,
          name: "Dr. Serena Mitchell",
          specialties: "Orthopedic Surgeon",
          inTime: "9:00 AM",
          outTime: "5:00 PM",
          days: ["Monday", "Wednesday", "Friday"]
        },
        {
          img: doc2,
          name: "Dr. Julian Bennett",
          specialties: "Cardiologist",
          inTime: "10:00 AM",
          outTime: "4:00 PM",
          days: ["Tuesday", "Thursday"]
        },
        {
          img: doc3,
          name: "Dr. Julian Bennett",
          specialties: "Cardiologist",
          inTime: "10:00 AM",
          outTime: "4:00 PM",
          days: ["Tuesday", "Thursday"]
        },
        {
          img: doc4,
          name: "Dr. Julian Bennett",
          specialties: "Cardiologist",
          inTime: "10:00 AM",
          outTime: "4:00 PM",
          days: ["Tuesday", "Thursday"]
        },
        {
          img: doc5,
          name: "Dr. Julian Bennett",
          specialties: "Cardiologist",
          inTime: "10:00 AM",
          outTime: "4:00 PM",
          days: ["Tuesday", "Thursday"]
        },
        {
          img: doc6,
          name: "Dr. Julian Bennett",
          specialties: "Cardiologist",
          inTime: "10:00 AM",
          outTime: "4:00 PM",
          days: ["Tuesday", "Thursday"]
        },
        // Other initial doctors
      ]);
    const [servicesData, setServicesData] = useState({
        title: "Our Services",
        description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Natus, quidem.",
        buttonLabel: "See Services",
        services: [
          {
            id: 1,
            icon: <RiMicroscopeLine size={50} className="text-primary mb-3" />,
            title: "Lab Test",
            description: "Comprehensive lab testing services for diagnostics.",
            link: "#",
            img: "", // Placeholder for the image
          },
          {
            id: 2,
            icon: <MdHealthAndSafety size={50} className="text-primary mb-3" />,
            title: "Health Check",
            description: "Regular health check-ups to ensure your well-being.",
            link: "#",
            img: "", // Placeholder for the image
          },
          {
            id: 3,
            icon: <FaHeartbeat size={50} className="text-primary mb-3" />,
            title: "Heart Health",
            description: "Specialized care for maintaining a healthy heart.",
            link: "#",
            img: "", // Placeholder for the image
          },
        ],
      });
    
      const addOrUpdateService = (newServiceData) => {
        setServicesData((prevData) => ({
          ...prevData,
          services: [...prevData.services, newServiceData], // Add new service to the list
        }));
      };

      const addOrUpdateDoctor = (newDoctor) => {
        setDoctors((prevDoctors) => {
          const index = prevDoctors.findIndex(doc => doc.name === newDoctor.name);
          if (index > -1) {
            const updatedDoctors = [...prevDoctors];
            updatedDoctors[index] = newDoctor;
            return updatedDoctors;
          }
          return [...prevDoctors, newDoctor];
        });
      };


    useEffect(() => {
        const checkToken = async () => {
            const isValid = await authServices.validateToken();
            if (isValid) {
                setIsTokenInvalid(true);
            }
            console.log("Token validation:", isValid);
        };
        checkToken();
    }, []);

    if (isTokenInvalid) {
        return (
            <PageNotFound />
        );
    }

    // if(authServices.validateToken() === true) {
    //     return(
    //         <>
    //             <PageNotFound></PageNotFound>
    //         </>
    //     );
    // }
    console.log(UserStorageService.getToken());
    return (
        <>
            <div className='dash-top-nav'>
            <Navbar changeSideNavStatus={changeSideNavStatus} />
            </div>
            <div className="main-view">
                    <div className={`side-navbar`}>
                        <SideNavContent list={menuItems} sideNavStatus={sideNavStatus} setSideNavStatus={setSideNavStatus} toggleSubmenu={toggleSubmenu} />
                    </div>
                    <div className="main-content">
                       
                        <div className="main-content-routes">
                            <Routes>
                                <Route path="/" element={<DashboardOverview />} />
                                <Route path="/DashboardOverview" element={<DashboardOverview />} />
                                <Route path="/AllPatient" element={<AllPatients />} />

                                <Route path="/AllPatientDise" element={<AllPatientDise />} />
                                <Route path="/ViewPatientDise" element={<ViewPatientDise />} />

                                <Route path="/add-patient" element={<AddPatient />} />
                                <Route path="/billing-report" element={<BillingReportPage />} />
                                <Route path="/view-bill-report" element={<BillingReportViewPage />} />
                                <Route path="/create-appointment" element={<AppointmentsAdd />} />
                                <Route path="/list-appointment" element={<Appointment />} />
                                <Route path="/view-appointment/:id" element={<AppointmentViewById />} />
                                <Route path="/edit-appointment/:id" element={<AppointmentUpdate />} />
                                <Route path="/AddEnquiry" element={<ViewEnquiry />} />
                                <Route path="/add-room" element={<Room />} />
                                <Route path="/view-live-bed" element={<ViewLiveBed/>}/>
                                <Route path="/view-room-history" element={<Roomhistory/>}/>
                                {/* <Route path="" */}
                                <Route path="/add-doctor" element={<AddDoctorForm addOrUpdateDoctor={addOrUpdateDoctor} />} />
                                <Route path="/view-doctor" element={<DoctorInfo doctors={doctors} setDoctors={setDoctors}/>} />
                                <Route path="/view-active-doctor" element={<EnabledDoctors/>} />
                                <Route path="/view-service" element={<ViewServices servicesData={servicesData} setServicesData={setServicesData} />} />
                                <Route path="/create-service" element={  <ServiceForm addOrUpdateService={addOrUpdateService} />
                                
} />
                            </Routes>
                        </div>
                    </div>
            </div>
        </>
    );
}

export default AdminView;