import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CommonInput, Navbar } from '../../components';
import './login.css';



const inputField = ['Email ID', 'Password'];

const apiUrl = process.env.REACT_APP_BACKEND_URL;

const AdminLogin = () => {
  const navigate = useNavigate();

  // Initialize state for form data
  const [formData, setFormData] = useState({
    'Email ID': '',
    'Password': ''
  });

  // Update state when an input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Handle the "Login" button click
  const handleLogin = (e) => {
    e.preventDefault();

    // Log the entered data
    console.log('Form data entered:', formData);

    // Send the form data to the backend
    fetch(apiUrl + "/AdminLoginDB", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Login failed');
        }
        return response.json();
      })
      .then(data => {
        console.log('Login success:', data);
        // Redirect to the '/create' route after successful login
        navigate('/create');
      })
      .catch(error => {
        console.error('Error:', error);
        // Log the form data even on failure
        console.log('Data entered by user on failure:', formData);
        // Alert the error message
        alert(`Error: ${error.message}`);
      });
  };

  return (
    <div className="user-login">
      			<Navbar />
      <div className="login-form" style={{ marginTop: '130px' }}>
        <h1 className="title-heading">Admin Login</h1>
        <div className="input-fields">
          {inputField.map((field) => (
            <CommonInput
              key={field}
              placeholderText={field}
              value={formData[field]}
              onChange={(e) => handleInputChange(field, e.target.value)}
            />
          ))}
        </div>
        <button className="btn-blue" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
};

export default AdminLogin;
