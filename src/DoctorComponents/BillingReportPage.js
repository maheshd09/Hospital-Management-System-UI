import React, { useRef, useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import '../DoctorCSS/BillingReportPage.css';
import axios from "axios";
import AppServices from '../services/AppServices';
import { useSnackbar } from '../component/SnackbarContext';


const BillingReportPage = () => {


    const reportRef = useRef();
    const [form, setForm] = useState({
        name: '',
        age: '',
        email: '',
        treatment: '',
        amount: '',
        diagnosis: '',
        prescription: '',
        notes: '',
        date: '',
        time: '',
    });

    const [errors, setErrors] = useState({});
    const [showPopup, setShowPopup] = useState(false); // State to control popup visibility
    const [loading, setLoading] = useState(false);
    const { showSnackbar } = useSnackbar();

    useEffect(() => {
        const now = new Date();
        const currentDate = now.toISOString().split('T')[0]; // Format: yyyy-MM-dd
        const currentTime = now.toLocaleTimeString(); // Keep the time as is
        setForm((prevForm) => ({
            ...prevForm,
            date: currentDate,
            time: currentTime,
        }));
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: '' });
    };

    const validateForm = () => {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = 'Name is required';
        if (!form.age.trim()) newErrors.age = 'Age is required';
        if (!form.email.trim()) newErrors.email = 'Email is required';
        if (!form.treatment.trim()) newErrors.treatment = 'Treatment is required';
        if (!form.amount.trim()) newErrors.amount = 'Amount is required';
        if (!form.diagnosis.trim()) newErrors.diagnosis = 'Diagnosis is required';
        if (!form.prescription.trim()) newErrors.prescription = 'Prescription is required';
        if (!form.notes.trim()) newErrors.notes = 'Doctor\'s Notes are required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handlePreview = () => {
        if (validateForm()) {
            setShowPopup(true); // Show the popup if validation passes
        }
    };

    // const generatePDF = async () => {
    //     const canvas = await html2canvas(reportRef.current, {
    //         scale: 2,
    //         useCORS: true,
    //     });
    //     const imgData = canvas.toDataURL('image/png');
    //     const pdf = new jsPDF('p', 'mm', 'a4');

    //     const pdfWidth = pdf.internal.pageSize.getWidth();
    //     const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    //     pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    //     pdf.save(`${form.name}_report.pdf`);
    // };

    const generatePDFAndSendEmail = async () => {
        if (!validateForm()) {
            return; // Stop if validation fails
        }

        setLoading(true);

        const canvas = await html2canvas(reportRef.current, {
            scale: 1,
            useCORS: true,
        });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);

        // Convert the PDF to a Blob
        const pdfBlob = pdf.output('blob');

        // Send the Blob to the backend
        const pdfArrayBuffer = pdf.output('arraybuffer'); // Get the ArrayBuffer
        const pdfUint8Array = new Uint8Array(pdfArrayBuffer); // Convert to Uint8Array
        const pdfBase64 = btoa(
            pdfUint8Array.reduce((data, byte) => data + String.fromCharCode(byte), '')
        );
        console.log('Base64 PDF:', pdfBase64);
        // Prepare the data object
        const data = {
            date: form.date,
            time: form.time,
            email: form.email,
            name: form.name,
            age: form.age,
            treatment: form.treatment,
            amount: form.amount,
            diagnosis: form.diagnosis,
            prescription: form.prescription,
            notes: form.notes,
            pdf: pdfBase64, // Add the Base64-encoded PDF
        };

        console.log('Sending data:', data);
        try {
            const response = await axios.post(AppServices.getUrl() + '/patient-report/generate', data, {
                headers: AppServices.getHeaders(),
                // timeout: 600000, // Set timeout to 60 seconds
            });
            // const stud = {
            //     'name': "adi",
            //     'age': 33

            // }
            // const response = await axios.post(AppServices.getUrl() + '/patient-report/test', stud, { headers: AppServices.getHeaders() });
            console.log('Response:', response.data);
            if (response) {
                showSnackbar('Email sended successfully!', 'success', 5000);
            } else {
                showSnackbar('Failed to send email!', 'error', 5000);
            }
        } catch (error) {
            console.error('Error sending email:', error);
            showSnackbar('Error while sending report!', 'error', 5000);
        } finally {
            setLoading(false); // Hide the loading bar
        }


    };

    return (
        <div className="billing-container">
            <h2>Patient Billing & Report</h2>

            {loading && (
                <div className="loading-overlay loading-bar">
                    <div className="spinner"></div>
                    <p className="loading-text">Please wait...</p>
                </div>
            )}

            <div className="form-section">
                <div className="form-group">
                    <input
                        name="name"
                        placeholder="Patient Name"
                        onChange={handleChange}
                        className={errors.name ? 'error-input' : ''}
                    />
                    {errors.name && <p className="error-text">{errors.name}</p>}
                </div>
                <div className="form-group">
                    <input
                        name="age"
                        placeholder="Age"
                        onChange={handleChange}
                        className={errors.age ? 'error-input' : ''}
                    />
                    {errors.age && <p className="error-text">{errors.age}</p>}
                </div>
                <div className="form-group">
                    <input
                        name="email"
                        placeholder="Email"
                        onChange={handleChange}
                        className={errors.email ? 'error-input' : ''}
                    />
                    {errors.email && <p className="error-text">{errors.email}</p>}
                </div>
                <div className="form-group">
                    <input
                        name="treatment"
                        placeholder="Treatment"
                        onChange={handleChange}
                        className={errors.treatment ? 'error-input' : ''}
                    />
                    {errors.treatment && <p className="error-text">{errors.treatment}</p>}
                </div>
                <div className="form-group">
                    <input
                        name="amount"
                        placeholder="Amount"
                        onChange={handleChange}
                        className={errors.amount ? 'error-input' : ''}
                    />
                    {errors.amount && <p className="error-text">{errors.amount}</p>}
                </div>
                <div className="form-group">
                    <textarea
                        name="diagnosis"
                        placeholder="Diagnosis"
                        onChange={handleChange}
                        className={errors.diagnosis ? 'error-input' : ''}
                    ></textarea>
                    {errors.diagnosis && <p className="error-text">{errors.diagnosis}</p>}
                </div>
                <div className="form-group">
                    <textarea
                        name="prescription"
                        placeholder="Prescription"
                        onChange={handleChange}
                        className={errors.prescription ? 'error-input' : ''}
                    ></textarea>
                    {errors.prescription && <p className="error-text">{errors.prescription}</p>}
                </div>
                <div className="form-group">
                    <textarea
                        name="notes"
                        placeholder="Doctor's Notes"
                        onChange={handleChange}
                        className={errors.notes ? 'error-input' : ''}
                    ></textarea>
                    {errors.notes && <p className="error-text">{errors.notes}</p>}
                </div>
            </div>

            <button className="preview-button" onClick={handlePreview}>
                Preview Report
            </button>

            {showPopup && (
                <div className="popup-overlay">
                    <div className="popup-content">
                        <button className="popup-close" onClick={() => setShowPopup(false)}>
                            ✖
                        </button>
                        <div ref={reportRef} className="report-preview">
                            <h3>Report Preview</h3>
                            <table className="table table-bordered">
                                <tbody>
                                    <tr>
                                        <th>Date</th>
                                        <td>{form.date}</td>
                                    </tr>
                                    <tr>
                                        <th>Time</th>
                                        <td>{form.time}</td>
                                    </tr>
                                    <tr>
                                        <th>Name</th>
                                        <td>{form.name}</td>
                                    </tr>
                                    <tr>
                                        <th>Age</th>
                                        <td>{form.age}</td>
                                    </tr>
                                    <tr>
                                        <th>Treatment</th>
                                        <td>{form.treatment}</td>
                                    </tr>
                                    <tr>
                                        <th>Amount</th>
                                        <td>{form.amount}</td>
                                    </tr>
                                    <tr>
                                        <th>Diagnosis</th>
                                        <td>{form.diagnosis}</td>
                                    </tr>
                                    <tr>
                                        <th>Prescription</th>
                                        <td>{form.prescription}</td>
                                    </tr>
                                    <tr>
                                        <th>Doctor's Notes</th>
                                        <td>{form.notes}</td>
                                    </tr>
                                    <tr>
                                        <th><strong>Total Bill</strong></th>
                                        <td><strong>{form.amount} /-</strong></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <button className="pdf-button" onClick={generatePDFAndSendEmail}>
                            Send Report To Patient Email
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BillingReportPage;