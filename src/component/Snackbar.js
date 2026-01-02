import React, { useState, useEffect } from 'react';
import '../CSS/Snackbar.css'; // Ensure you create a CSS file for styling

const Snackbar = ({ message, type , duration = 3000 }) => {
  const [visible, setVisible] = useState(false);

  const vis =true;
  useEffect(() => {
    if (message) {
      setVisible(true);
      console.log("Snackbar message:", visible);
      
      const timer = setTimeout(() => {
        setVisible(false);
        console.log("Snackbar message:", visible);

      }, duration);

      return () => clearTimeout(timer); // Cleanup timer on unmount
    }
  }, [message, duration]);

  const getIcon = () => {
    console.log("Snackbar type:", type);
    if (type === 'success') {
      return <span className="icon-success">✔️</span>; // Success icon
    } else if (type === 'error') {
      return <span className="icon-error">❌</span>; // Error icon
    }
    return null;
  };

  return (
    <div className={`snackbar-container  ${visible ? "show" : ""} w-100 d-flex justify-content-center align-items-center z-100`}>
    <div className={`snackbar ${type==='success' ? "custom-green" : "custom-red"} text-white rounded-4`} >
      {getIcon()}
      <span className="ms-2">{message}</span>
      </div>
    </div>
  );
};

export default Snackbar;