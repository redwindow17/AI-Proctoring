import React, { useState } from 'react';
import { CommonInput, Navbar } from '../../components';
import './create.css';

const inputField = [
  'Email ID',
  'Organization Name',
  'Test Name',
  'Question Paper Link (Google Form)',
  'Date  DD/MM/YYYY',
  'Start Time HH:MM AM/PM',
  'Duration of exam'
];

const apiUrl = process.env.REACT_APP_BACKEND_URL;

// Helper function to generate an 8-character alphanumeric code
const generateUniqueCode = () => {
  return Math.random().toString(36).substr(2, 8).toUpperCase();
};

const Create = () => {
  // Initialize form state with empty strings for each field
  const [formData, setFormData] = useState(
    inputField.reduce((acc, field) => {
      acc[field] = '';
      return acc;
    }, {})
  );

  // Update state when an input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Handle the "Create" button click
  const handleCreate = () => {
    // Generate a unique code to be used for the test
    const uniqueCode = generateUniqueCode();
    // Append the unique code to the form data
    const dataToSend = { ...formData, uniqueCode };

    // Log the data that the user entered
    console.log('Form data to be sent:', dataToSend);

    fetch(apiUrl + "/createTestDB", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dataToSend)
    })
      .then(response => {
        if (!response.ok) {
          // If the response is not OK, throw an error to be caught below
          throw new Error('Failed to store data');
        }
        return response.json();
      })
      .then(data => {
        console.log('Success:', data);
        // Alert the unique code to the user upon success
        alert(`Test created successfully. Unique Code: ${uniqueCode}`);
      })
      .catch(error => {
        console.error('Error:', error);
        // Log the data entered by the user even if storing data fails
        console.log('Data entered by user on failure:', dataToSend);
        // Alert any errors that occur
        alert(`Error: ${error.message}`);
      });
  };

  return (
    <div className="client-create">
			<Navbar />
      <div className="create-form" style={{ marginTop: '130px' }}>
        <h1 className="title-heading">Create a test</h1>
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
        <button className="btn btn-info btn-lg" onClick={handleCreate}>
          Create
        </button>
      </div>
    </div>
  );
};

export default Create;
