import React, { useEffect, useState } from 'react';
import './BillingReportViewPage.css';
import { useSnackbar } from '../component/SnackbarContext';
import AppServices from '../services/AppServices';
import axios from 'axios';

const BillingReportViewPage = () => {
    const [reportData, setReportData] = useState([]);
    const [loading, setLoading] = useState(true);
    const { showSnackbar } = useSnackbar();

    useEffect(() => {
        const fetchReport = async () => {
            try {
                const response = await axios.get(
                    AppServices.getUrl() + '/patient-report/getreportList',
                    {
                        headers: AppServices.getHeaders(),
                    }
                );
                console.log('Response:', response.data);

                if (response?.data) {
                    setReportData(response.data);
                    showSnackbar('Updated successfully!', 'success', 5000);
                } else {
                    showSnackbar('Failed to update!', 'error', 5000);
                }
            } catch (error) {
                console.error('Error updating data:', error);
                showSnackbar('Error while updating data!', 'error', 5000);
            } finally {
                setLoading(false);
            }
        };

        fetchReport();
    }, []);

    const handleViewPDF = async (id) => {
        try {
          const response = await axios.get(
            AppServices.getUrl() + `/patient-report/download/${id}`,
            {
              headers: AppServices.getHeaders(),
              responseType: 'arraybuffer', // important for binary data
            }
          );
      
          const blob = new Blob([response.data], { type: 'application/pdf' });
          const blobUrl = window.URL.createObjectURL(blob);
      
          // Option 1: Open PDF in new tab
          window.open(blobUrl, '_blank');
      
          // Option 2 (Optional): Show in a modal with iframe (needs modal setup)
          // setPdfUrl(blobUrl); // then render <iframe src={pdfUrl} />
        } catch (error) {
          console.error('Error fetching PDF:', error);
          showSnackbar('Failed to load PDF.', 'error');
        }
      };
      
    if (loading) return <p>Loading...</p>;

    if (!reportData) return <p>No report data available.</p>;

    return (
        <div className="report-view-container p-4">
            <h2>Patient Billing Report</h2>
            <div className="table-wrapper">
                <table className="report-table">
                    <thead>
                        <tr>
                            <th>Bill ID</th>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Email</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Treatment</th>
                            <th>Diagnosis</th>
                            <th>Prescription</th>
                            <th>Doctor's Notes</th>
                            <th>Total Bill</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reportData.map((report, index) => (
                            <tr key={index}>
                                <td>{report.id}</td>
                                <td>{report.patient.name}</td>
                                <td>{report.patient.age}</td>
                                <td>{report.patient.email}</td>
                                <td style={{textWrap: 'nowrap'}}>{report.date}</td>
                                <td>{report.time}</td>
                                <td>{report.treatment}</td>
                                <td>{report.diagnosis}</td>
                                <td>{report.prescription}</td>
                                <td>{report.notes}</td>
                                <td style={{textWrap: 'nowrap'}}><strong>{report.amount} /-</strong></td>
                                <td><div className='btn btn-link text-success' onClick={() => handleViewPDF(report.id)}>View Report</div></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    );

};

export default BillingReportViewPage;
