import React, { useEffect, useState } from 'react';
import axios from 'axios';  
import { useNavigate } from "react-router-dom";

const tableStyle = {
  body: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f3f4f6',
    margin: 0,
  },
  tableContainer: {
    width: '90%',  // Allow the table container to take up 90% of the screen width
    maxWidth: '1200px',  // Maximum width to prevent it from stretching too much
    background: 'white',
    boxShadow: '0 4px 12px rgba(33, 5, 106, 0.15)',
    borderRadius: '10px',
    overflow: 'hidden',
    padding: '20px',
    overflowX: 'auto', // Allow horizontal scrolling if content overflows
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'center',
    tableLayout: 'auto',  // Automatically adjust the column width based on content
  },
  thTd: {
    padding: '14px',  // Padding for better readability
    border: '1px solid #ddd',
    fontSize: '16px',  // Increased font size for better legibility
  },
  thead: {
    backgroundColor: '#080e1e74',
    color: 'white',
  },
  tbodyHover: {
    backgroundColor: '#f9fafb',
  },
  actionColumn: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  actionButton: {
    cursor: 'pointer',
    padding: '6px 12px',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    transition: 'background-color 0.3s',
  },
  actionButtonDelete: {
    backgroundColor: '#e74c3c',
  },
  actionButtonUpdate: {
    backgroundColor: '#2ecc71',
  },
  actionButtonHover: {
    backgroundColor: '#2980b9', // Hover color for the buttons
  },
};

const ViewPlace = () => {
  const navigate = useNavigate();  
  const [locations, setLocations] = useState([]);  

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const response = await axios.get('http://localhost:3001/ViewPlace');
        setLocations(response.data);  
      } catch (error) {
        console.error('Error fetching the data:', error);
      }
    };
    fetchLocations();
  }, []);  

  const handleDelete = async (locationId) => {
    try {
        await axios.delete(`http://localhost:3001/delete_place/${locationId}`);
        setLocations(locations.filter(location => location._id !== locationId));
    } catch (error) {
        console.error("Error deleting location:", error);
    }
  };

  const handleSubmit = async (locationId) => {
    try {
      navigate(`/placeupdate/${locationId}`); 
    } catch (error) {
      console.error("Error updating place:", error);
    }
  };

  return (
    <div style={tableStyle.body}>
      <div style={tableStyle.tableContainer}>
        <table style={tableStyle.table}>
          <thead style={tableStyle.thead}>
            <tr>
              <th style={tableStyle.thTd}>Image</th>
              <th style={tableStyle.thTd}>Location</th>
              <th style={tableStyle.thTd}>Latitude</th>
              <th style={tableStyle.thTd}>Longitude</th>
              <th style={tableStyle.thTd}>Details</th>
              <th style={tableStyle.thTd}>Max Budget</th>
              <th style={tableStyle.thTd}>Min Budget</th>
              <th style={tableStyle.thTd} colSpan={2}>Action</th>
            </tr>
          </thead>
          <tbody>
            {locations.map((location) => (
              <tr key={location._id} style={tableStyle.tbodyHover}>
                <td style={tableStyle.thTd}>
                  {/* Correctly format the image URL */}
                  <img src={`http://localhost:3001/${location.image}`} alt={location.location} style={{ width: '200px', height: 'auto' }} />
                </td>
                <td style={tableStyle.thTd}>{location.location}</td>
                <td style={tableStyle.thTd}>{location.latitude}</td>
                <td style={tableStyle.thTd}>{location.longitude}</td>
                <td style={tableStyle.thTd}>{location.details}</td>
                <td style={tableStyle.thTd}>{location.maxbudget}</td>
                <td style={tableStyle.thTd}>{location.minbudget}</td>
                <td style={tableStyle.thTd}>
                  <button
                    style={{
                      ...tableStyle.actionButton,
                      ...tableStyle.actionButtonDelete,
                    }}
                    onClick={() => handleDelete(location._id)} 
                  >
                    Delete
                  </button>
                </td>
                <td style={tableStyle.thTd}>
                  <button
                    style={{
                      ...tableStyle.actionButton,
                      ...tableStyle.actionButtonUpdate,
                    }}
                    onClick={() => handleSubmit(location._id)} 
                  >
                    Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewPlace;
