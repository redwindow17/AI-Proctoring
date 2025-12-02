import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import logo from './../../assets/logofont.svg';
import human from './../../assets/human.svg';
import { CommonInput, WebcamCapture, Navbar } from '../../components';
import './register.css';

const inputField = ['Email ID', 'Full Name', 'Password'];

const apiUrl = process.env.REACT_APP_BACKEND_URL;

const Register = () => {
  const navigate = useNavigate();

  // Initialize form state for each input field
  const [formData, setFormData] = useState(
    inputField.reduce((acc, field) => {
      acc[field] = '';
      return acc;
    }, {})
  );

  // Handle changes in each input field
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Handle the "Register" button click
  const handleRegister = (e) => {
    e.preventDefault();

    // Log the entered data regardless of success or failure
    console.log('Form data entered:', formData);

    // Send the form data to the backend endpoint
	fetch(apiUrl + "/NewRegisterDB", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
      .then(response => {
        if (!response.ok) {
          // Throw an error to trigger the catch block
          throw new Error('Failed to register user');
        }
        return response.json();
      })
      .then(data => {
        console.log('Data stored successfully:', data);
        // Redirect to the homepage after successful registration
        navigate('/');
      })
      .catch(error => {
        console.error('Error storing data:', error);
        // Log the data entered by the user even if storing data fails
        console.log('Data entered by user on failure:', formData);
        // Alert any errors that occur
        alert(`Error: ${error.message}`);
      });
  };

  return (<>
  	<Navbar />
    <div className="user-register">
      {/* <div className="logo">
        <img src={logo} alt="aankh-logo" />
      </div> */}
      <div className="register-form">
        <h1 className="title-heading">Register</h1>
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
        <div className="image-capture">
          <img src={human} alt="human-outline" />
          <WebcamCapture />
        </div>
        <button className="btn btn-info btn-lg" onClick={handleRegister}>
          Register
        </button>
      </div>
    </div> </>
  );
};

export default Register;
