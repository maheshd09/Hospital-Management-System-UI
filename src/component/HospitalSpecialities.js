import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom'; // Import Link & useNavigate
import '../CSS/HospitalSpecialities.css';
import img1 from '../assets/Speciality/cardiology.png';
import img2 from '../assets/Speciality/Ophthalmology.png';
import img3 from '../assets/Speciality/Neurology.png';
import img4 from '../assets/Speciality/Dentist.png';
import img5 from '../assets/Speciality/cardiology.png';
import img6 from '../assets/Speciality/Ophthalmology.png';
// import Addpatient from "";

const HospitalSpecialities = () => {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef(null);
  const navigate = useNavigate(); // For programmatic navigation

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setAnimate(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const specialties = [
    { id: 1, name: 'Cardiology', img: img1 },
    { id: 2, name: 'Ophthalmology', img: img2 },
    { id: 7, name: 'Neurology', img: img3 },
    { id: 8, name: 'Dentist', img: img4 },
    { id: 9, name: 'Cardiology', img: img5 },
    { id: 10, name: 'Ophthalmology', img: img6 },
  ];

  // Motion variants for animations
  const fadeIn = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    transition: { duration: 2 },
  };

  const cardVariant = (idx) => ({
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    transition: { duration: 0.5, delay: idx * 0.2, ease: "easeInOut" },
  });

  return (
    <motion.section ref={sectionRef} className="clinical-excellence" {...fadeIn}>
      <div className="excellence-container">
        <h1>Specialities</h1>
        <p>Explore Specialized Services Available at the Medicare Hospitals</p>

        <motion.div className="specialties-grid">
          {specialties.map((specialty, idx) => (
            <motion.div key={specialty.id} className="specialty-card" {...cardVariant(idx)}>
              <div className="specialty-icon">
                <img src={specialty.img} alt={specialty.name} />
              </div>
              <span>{specialty.name}</span>
            </motion.div>
          ))}
        </motion.div>

       
        {/* <div className="view-all-container">
          <button className="view-all-btn" onClick={() => navigate('/Specialities')}>
            View All Specialities
          </button>
        </div> */}
      </div>
    </motion.section>
  );
};

export default HospitalSpecialities;
