import React from 'react';
import healthinLogo from '../assets/healthinsuarance.png'
import "../CSS/HealthInsurance.css"

const HealthInsurance = () => {
  return (
    <div>
      {/* Top Banner */}
      <div style={{ backgroundColor: '#e9f7fb', padding: '50px 0', textAlign: 'center', position: 'relative' }}>
        {/* <h1>Health Insurance</h1> */}
        <img
          src={healthinLogo} // <-- Replace with correct image path
          alt="Health Insurance Banner"
          style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', marginTop: '20px' }}
        />
      </div>

      {/* Main Content */}
      <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ color: '#2363ad' }}>Health Insurance</h2>
        <p><strong>Your easy guide to avail cashless hospitalization.</strong></p>
        <p>
          Worried about your loved one's health and paying for it?
          Medicare Hospital accepts medical policies from 30 different insurance companies and 25+ different Third Party Administrators (TPA's) across India. 
          With EMI facilities also available, we make it easy for our patients in their hours of need.
        </p>

     

        {/* Partners Section */}
        <div style={{ marginTop: '50px' }}>
          <h3 style={{ color: '#2363ad' }}>Corporate and Insurance Partners</h3>
          {/* You can list the partners here */}
          <ul style={{ listStyleType: 'disc', paddingLeft: '20px', marginTop: '20px' }} className='healthInsurance-ul justify-content-center'>
            <li>Reliance General Insurance</li>
            <li>ICICI Lombard</li>
            <li>HDFC ERGO</li>
            <li>Star Health and Allied Insurance</li>
            <li>New India Assurance</li>
            <li>United India Insurance</li>
            <li>Bajaj Allianz General Insurance</li>
            <li>Max Bupa Health Insurance</li>
            <li>Aditya Birla Health Insurance</li>
            <li>Oriental Insurance</li>
            <li>Future Generali India Insurance</li>
            <li>Tata AIG General Insurance</li>
            <li>Cholamandalam MS General Insurance</li>
            <li>ManipalCigna Health Insurance</li>
            <li>National Insurance Company</li>
          </ul>
        </div>

        <div style={{ marginTop: '50px', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
          <h3 style={{ color: '#2363ad' }}>EMI Options</h3>
          <p>
            Medicare Hospital has also tied up with Healthfin, a Pune-based startup which helps people afford the advised medical or dental treatment and even cosmetic procedures at a hospital of their choice through easy EMI options. 
            This helps us provide financial assistance to our patients in their hours of need. Transparent, easy, and economical - Healthfin makes paying for health services as easy as buying any consumer goods.
          </p>
          <p>
            A patient can choose to pay for a procedure by opting right from a 9-month tenure interest-free scheme up to 3 years of low-interest rate plans. 
            Healthfin facilitates funding for any type of non-emergency treatment too: Be it a daycare surgery, knee replacement procedure, or to cover intensive care stay of a long period. 
            For more information, reach out to their Help Desk next to the Medicare Hospital reception.
          </p>
        </div>
      </div>
    </div>
  );
};



export default HealthInsurance;
