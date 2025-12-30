import React, { useEffect, useState } from 'react';
import axios from 'axios'; 
import { useNavigate } from 'react-router-dom'; 

const tableStyle = {
  body: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f3f4f6',
    margin: 0
  },
  tableContainer: {
    width: '80%',
    maxWidth: '800px',
    background: 'white',
    boxShadow: '0 4px 8px rgba(33, 5, 106, 0.1)',
    borderRadius: '10px',
    overflow: 'hidden',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'center',
  },
  thTd: {
    padding: '12px',
    border: '1px solid #ddd',  // Added borders for all table elements
    textAlign: 'center',
  },
  thead: {
    backgroundColor: '#080e1e74',
    color: 'white',
  },
  tbodyHover: {
    backgroundColor: '#f1f5f9',
  },
  actionButton: {
    padding: '8px 16px',
    margin: '5px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  actionButtonDelete: {
    backgroundColor: '#e74c3c',
    color: 'white',
  },
  actionButtonUpdate: {
    backgroundColor: '#3498db',
    color: 'white',
  },
  actionTh: {
    border: '1px solid #ddd', // Ensure colspan headers have visible borders
    padding: '12px',
    textAlign: 'center',
  }
};

const ViewFeedback = () => {
  const navigate = useNavigate();
  const [feedback, setFeedback] = useState([]);  

  useEffect(() => {
    const fetchfeedback = async () => {
      try {
        const response = await axios.get('http://localhost:3001/ViewFeedback');
        setFeedback(response.data);
      } catch (error) {
        console.error('Error fetching the data:', error);
      }
    };
    fetchfeedback();
  }, []);  



  return (
    <div style={tableStyle.body}>
      <div style={tableStyle.tableContainer}>
        <table style={tableStyle.table}>
          <thead style={tableStyle.thead}>
            <tr>
              <th style={tableStyle.thTd}> Rating </th>
              <th style={tableStyle.thTd}>yourfeedback</th>
            </tr>
          </thead>
          <tbody>
            {feedback.map((feedback, index) => (
              <tr key={index} style={tableStyle.tbodyHover}>
                <td style={tableStyle.thTd}>{feedback.rating}⭐️ </td>
                <td style={tableStyle.thTd}>{feedback.feedback}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewFeedback;
