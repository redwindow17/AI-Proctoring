import React, { useState, useEffect, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import './weblivecapture.css';

const videoConstraints = {
  width: 1280,
  height: 720,
  facingMode: 'user'
};

const WebLiveCapture = ({ onViolation, captureInterval = 5000, isEnabled = true }) => {
  const webcamRef = useRef(null);
  // Removed the unused 'image' state
  const [isProcessing, setIsProcessing] = useState(false);
  const [status, setStatus] = useState({
    warning: '',
    suspiciousObjects: [],
    isViolation: false
  });

  // Function to capture an image from webcam
  const capture = useCallback(() => {
    if (webcamRef.current && isEnabled && !isProcessing) {
      const imageSrc = webcamRef.current.getScreenshot();
      // We no longer store the image in state since it's not being used elsewhere
      return imageSrc;
    }
    return null;
  }, [webcamRef, isEnabled, isProcessing]);

  // Function to send image to backend for processing
  const processImage = useCallback(async () => {
    const capturedImage = capture();
    if (!capturedImage) return;

    setIsProcessing(true);
    try {
      // The API expects base64 image data, which is what webcam.getScreenshot() provides
      // We just need to remove the prefix 'data:image/jpeg;base64,'
      const base64Image = capturedImage.split(',')[1];
      
      const response = await fetch('http://localhost:8080/predict_people', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          image: base64Image
        })
      });

      if (!response.ok) {
        throw new Error('Failed to process image');
      }

      const result = await response.json();
      
      // Determine if this is a violation based on the warning
      const isViolation = result.warning && result.warning !== '';
      
      // Update status with detection results
      setStatus({
        warning: result.warning || '',
        suspiciousObjects: result.suspicious_objects || [],
        isViolation: isViolation
      });

      // If violation detected, notify parent component
      if (isViolation && onViolation) {
        // Determine violation type based on the warning message
        let violationType = 'unknown';
        if (result.warning.includes('multiple') || result.warning.includes('Several')) {
          violationType = 'multiple_faces';
        } else if (result.warning.includes('no') || result.warning.includes('No person')) {
          violationType = 'no_face';
        } else if (result.suspicious_objects && result.suspicious_objects.length > 0) {
          violationType = 'forbidden_object';
        }
        
        onViolation({
          type: violationType,
          message: result.warning,
          details: {
            objects: result.suspicious_objects
          }
        });
      }
    } catch (error) {
      console.error('Error processing image:', error);
    } finally {
      setIsProcessing(false);
    }
  }, [capture, onViolation]);

  // Set up interval for periodic image capture and analysis
  useEffect(() => {
    let intervalId;
    
    if (isEnabled) {
      intervalId = setInterval(processImage, captureInterval);
    }
    
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [processImage, captureInterval, isEnabled]);

  // Visual indicators for monitoring status (optional, can be hidden with CSS if needed)
  const getStatusIndicator = () => {
    if (status.isViolation) {
      return <div className="status-indicator violation">{status.warning}</div>;
    }
    return null;
  };

  return (
    <div className="webcam-container">
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        height={150}
        width={300}
        videoConstraints={videoConstraints}
      />
      
      {getStatusIndicator()}
      
      {/* Hidden button - we'll use automatic capture instead */}
      <button className="hide" onClick={capture}>
        Capture photo
      </button>
    </div>
  );
};

export default WebLiveCapture;