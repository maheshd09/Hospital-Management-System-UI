import React from "react";
import { motion } from "framer-motion"; // Import framer-motion
import img from "../assets/img/about.jpg";
import 'bootstrap/dist/css/bootstrap.min.css';
import "../CSS/about.css"; // For any additional custom styles

const About = () => {
  // Define fade-in variant for the elements
  const fadeIn = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    transition: { duration: 2 },
  };

  return (
    <div className="about-us-view min-vh-90 d-flex">
      <div className="about-us-container d-flex flex-column flex-lg-row justify-content-between align-items-center">
        {/* About Section Text */}
        <motion.div
          className="col-12 col-lg-6 mb-4 mb-lg-0"
          {...fadeIn} // Apply fade-in effect
        >
          <h1 className="about-title mb-4 text-center">About Us</h1>
          <p className="text-justify">
            At Medicare, we are committed to providing compassionate, high-quality healthcare to every patient who walks through our doors. With a team of experienced doctors, dedicated nurses, and skilled medical professionals, we offer a full range of medical services — from routine check-ups to advanced surgical procedures.
          </p>
          <p className="text-justify">
            Founded on the values of care, trust, and excellence, our hospital is equipped with state-of-the-art technology and modern facilities to ensure accurate diagnosis, effective treatment, and a comfortable experience for patients and their families.
          </p>
          <p className="text-justify">
            We believe that healthcare is not just about treating illness — it’s about supporting overall well-being. Our patient-first approach ensures that everyone receives personalized care in a safe, respectful, and healing environment.
          </p>
        </motion.div>

        {/* About Section Image */}
        <motion.div
          className="col-12 col-lg-6 d-flex justify-content-center"
          {...fadeIn} // Apply fade-in effect
        >
          <img src={img} className="img-fluid rounded" alt="About us" />
        </motion.div>
      </div>
    </div>
  );
};

export default About;
