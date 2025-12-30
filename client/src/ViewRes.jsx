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
    margin: 0,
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
  },
  thTd: {
    padding: '12px',
    border: '1px solid #ddd',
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
    padding: '6px 12px',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  actionButtonDelete: {
    backgroundColor: '#e74c3c', // Red color for delete
  },
  actionButtonUpdate: {
    backgroundColor: '#2ecc71', // Green color for update
  },
  actionButtonHover: {
    backgroundColor: '#2980b9', // Hover color for buttons
  },
};

const ViewRes = () => {
  const navigate = useNavigate();
  const [locations, setLocations] = useState([]);  // Store fetched data here

  useEffect(() => {
    // Fetch data from the backend API
    const fetchLocations = async () => {
      try {
        const response = await axios.get('http://localhost:3001/ViewRes');
        setLocations(response.data);  // Update the state with the fetched data
      } catch (error) {
        console.error('Error fetching the data:', error);
      }
    };

    fetchLocations();
  }, []);  // Empty dependency array means this runs once when the component mounts

  // Delete handler
  const handleDelete = async (RestoId) => {
    try {
      await axios.delete(`http://localhost:3001/delete_resto/${RestoId}`);  // Make sure to pass the correct API endpoint for deleting
      setLocations(locations.filter(location => location._id !== RestoId)); // Remove deleted location from state
    } catch (error) {
      console.error('Error deleting location:', error);
    }
  };

  // Submit handler for Update form
  const handleSubmit = async (RestoId) => {
    try{
      navigate(`/RestoUpdate/${RestoId}`);
    }catch(error){
      console.log("Error updating Restaurant",error);
    }
  };

  return (
    <div style={tableStyle.body}>
      <div style={tableStyle.tableContainer}>
        <table style={tableStyle.table}>
          <thead style={tableStyle.thead}>
            <tr>
              <th style={tableStyle.thTd}>Location</th>
              <th style={tableStyle.thTd}>Restaurant Name</th>
              <th style={tableStyle.thTd}>Menu</th>
              <th style={tableStyle.thTd}>Max Budget</th>
              <th style={tableStyle.thTd}>Min Budget</th>
              <th style={tableStyle.thTd} colSpan={2}>Actions</th> {/* Added Actions column */}
            </tr>
          </thead>
          <tbody>
            {locations.map((location) => (
              <tr key={location._id} style={tableStyle.tbodyHover}>
                <td style={tableStyle.thTd}>{location.location}</td>
                <td style={tableStyle.thTd}>{location.RestaurantName}</td>
                <td style={tableStyle.thTd}>{location.menu}</td>
                <td style={tableStyle.thTd}>{location.maxbudget}</td>
                <td style={tableStyle.thTd}>{location.minbudget}</td>
                <td style={tableStyle.thTd}>
                  <button
                    style={{
                      ...tableStyle.actionButton,
                      ...tableStyle.actionButtonDelete,
                    }}
                    onClick={() => handleDelete(location._id)} // Delete handler using _id
                  >
                    Delete
                  </button>
                  </td>
                  <td  style={tableStyle.thTd}>
                  <button
                    style={{
                      ...tableStyle.actionButton,
                      ...tableStyle.actionButtonUpdate,
                    }}
                    onClick={() => handleSubmit(location._id)} // Update handler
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

export default ViewRes;

