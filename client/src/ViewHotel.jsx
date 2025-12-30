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

const ViewHotel = () => {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState([]);  

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const response = await axios.get('http://localhost:3001/ViewHotel');
        setHotels(response.data);
      } catch (error) {
        console.error('Error fetching the data:', error);
      }
    };
    fetchHotel();
  }, []);  

  const handleDelete = async (locationId) => {
    try {
      await axios.delete(`http://localhost:3001/delete_Hotel/${locationId}`);  
      setHotels(hotels.filter(hotel => hotel._id !== locationId)); 
    } catch (error) {
      console.error('Error deleting location:', error);
    }
  };

  const handleSubmit = async (HotelId) => {
    try {
      navigate(`/Hotelupdate/${HotelId}`);
    } catch(error) {
      console.log("Error updating Hotel", error);
    }
  };

  return (
    <div style={tableStyle.body}>
      <div style={tableStyle.tableContainer}>
        <table style={tableStyle.table}>
          <thead style={tableStyle.thead}>
            <tr>
              <th style={tableStyle.thTd}>Location</th>
              <th style={tableStyle.thTd}>Hotel Name</th>
              <th style={tableStyle.thTd}>Rating</th>
              <th style={tableStyle.thTd}>Max Capacity</th>
              <th style={tableStyle.thTd}>Rate</th>
              <th style={tableStyle.actionTh} colSpan={2}>Actions</th> {/* Styled colspan border */}
            </tr>
          </thead>
          <tbody>
            {hotels.map((hotel, index) => (
              <tr key={index} style={tableStyle.tbodyHover}>
                <td style={tableStyle.thTd}>{hotel.location}</td>
                <td style={tableStyle.thTd}>{hotel.HotelName}</td>
                <td style={tableStyle.thTd}>{hotel.Rating}</td>
                <td style={tableStyle.thTd}>{hotel.MaxCapacity}</td>
                <td style={tableStyle.thTd}>{hotel.Rate}</td>
                <td style={tableStyle.thTd}>
                  <button
                    style={{
                      ...tableStyle.actionButton,
                      ...tableStyle.actionButtonDelete,
                    }}
                    onClick={() => handleDelete(hotel._id)} 
                  >
                    Delete
                  </button>
                  <button
                    style={{
                      ...tableStyle.actionButton,
                      ...tableStyle.actionButtonUpdate,
                    }}
                    onClick={() => handleSubmit(hotel._id)} 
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

export default ViewHotel;
