import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CommonInput, Navbar } from '../../components';
import './login.css';

const inputField = ['Email ID', 'Password'];

const apiUrl = process.env.REACT_APP_BACKEND_URL;

const Login = () => {

  // Initialize the navigate function from useNavigate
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
    
    // Log the data entered by the user
    console.log('Login data entered:', formData);
    
    // Send the form data to the backend endpoint
    fetch(apiUrl + "/UserLoginDB", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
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
        // Handle successful login (e.g., redirect or update UI)
		navigate('/');
      })
      .catch(error => {
        console.error('Login error:', error);
        // Alert the error message
        alert(`Error: ${error.message}`);
      });
  };

  return (
    <div className="user-login">
			<Navbar />
      <div className="login-form" style={{ marginTop: '130px' }}>
        <h1 className="title-heading">User Login</h1>
        <div className="input-fields">
          {inputField.map(field => (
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

export default Login;
