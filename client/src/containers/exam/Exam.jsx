import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Timer, WebLiveCapture } from './../../components';
import './exam.css';

const Exam = ({
  examName = 'Periodic Test - DBMS: 20th January, 2022',
  studentID = '1902112',
  studentEmail = 'tusharnankani3@gmail.com',
  duration = 60,
  formLink = 'https://forms.gle/vDzy5dZq5LEJ5VAP8'
}) => {
  const warningCnt = useRef(0);
  const [isFullScreenActive, setIsFullScreenActive] = useState(!!document.fullscreenElement);
  const [violationCount, setViolationCount] = useState({
    multiple_faces: 0,
    no_face: 0,
    forbidden_object: 0,
    unknown: 0
  });

  // Create overlay element if it doesn't exist
  useEffect(() => {
    if (!document.getElementById('overlay')) {
      const overlayDiv = document.createElement('div');
      overlayDiv.id = 'overlay';
      overlayDiv.className = 'hide';
      overlayDiv.innerHTML = '<div><h2>Your exam has been paused</h2><p>Please follow the proctor instructions to continue.</p></div>';
      document.body.appendChild(overlayDiv);
    }
  }, []);

  const disableForm = useCallback(() => {
    const overlay = document.getElementById('overlay');
    if (overlay) {
      overlay.classList.remove('hide');
      overlay.classList.add('disable');
    }
  }, []);

  const enableForm = useCallback(() => {
    const overlay = document.getElementById('overlay');
    if (overlay) {
      overlay.classList.add('hide');
      overlay.classList.remove('disable');
    }
  }, []);

  const enterFullScreen = () => {
    const element = document.documentElement;
    if (!document.fullscreenElement) {
      if (element.requestFullscreen) {
        element.requestFullscreen().catch(err =>
          console.error('Error enabling full-screen mode:', err)
        );
      } else if (element.mozRequestFullScreen) {
        element.mozRequestFullScreen();
      } else if (element.webkitRequestFullscreen) {
        element.webkitRequestFullscreen();
      } else if (element.msRequestFullscreen) {
        element.msRequestFullscreen();
      }
    }
  };

  const handleFullscreenChange = useCallback(() => {
    if (document.fullscreenElement) {
      setIsFullScreenActive(true);
      enableForm();
      console.log('Full-screen mode active.');
    } else {
      setIsFullScreenActive(false);
      warningCnt.current += 1;
      alert('You are not in full-screen mode. Please enter full-screen mode to continue the exam.');
      console.log(`Full-screen exit alert triggered. Total alerts: ${warningCnt.current}`);
      disableForm();
      if (warningCnt.current > 5) {
        const overlay = document.getElementById('overlay');
        if (overlay) overlay.classList.add('terminate');
      }
    }
  }, [disableForm, enableForm]);

  const handleKeyDown = useCallback((event) => {
    if (
      event.keyCode === 123 ||
      (event.ctrlKey && event.shiftKey && ['I', 'J', 'C'].includes(event.key.toUpperCase()))
    ) {
      event.preventDefault();
      warningCnt.current += 1;
      alert('Developer Tools are disabled. Please close them.');
      console.log(`Developer tools shortcut detected (key: ${event.key}, keyCode: ${event.keyCode}). Total alerts: ${warningCnt.current}`);
      disableForm();
      if (warningCnt.current > 5) {
        const overlay = document.getElementById('overlay');
        if (overlay) overlay.classList.add('terminate');
      }
    }
  }, [disableForm]);

  const handleContextMenu = useCallback((event) => {
    event.preventDefault();
    console.log('Right-click disabled.');
  }, []);

  // New handler for proctoring violations - modified to not use removed state
  const handleViolation = useCallback((violation) => {
    // Log the violation
    console.log(`Proctoring violation detected: ${violation.type}`, violation);
    
    // Update violation counter
    setViolationCount(prev => ({
      ...prev,
      [violation.type]: prev[violation.type] + 1
    }));
    
    // Take action based on violation type and count
    const updatedCount = violationCount[violation.type] + 1;
    
    // Issue warning for first few violations
    if (updatedCount <= 3) {
      alert(`Warning: ${violation.message}`);
    } 
    // Disable form after repeated violations
    else if (updatedCount > 3) {
      warningCnt.current += 1;
      alert(`Serious violation detected: ${violation.message}`);
      disableForm();
      
      if (warningCnt.current > 5) {
        const overlay = document.getElementById('overlay');
        if (overlay) overlay.classList.add('terminate');
      }
    }
    
    // Log violation details to console (can be replaced with server logging)
    console.log(`Violation reported: ${violation.type} - ${violation.message}`, {
      studentID,
      studentEmail,
      examName,
      violation,
      timestamp: new Date().toISOString()
    });
    
  }, [disableForm, violationCount, studentID, studentEmail, examName]);

  useEffect(() => {
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('contextmenu', handleContextMenu);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [handleFullscreenChange, handleKeyDown, handleContextMenu]);

  return (
    <>
      <div id="overlay" className="hide"></div>
      <div className={`exam-container ${!isFullScreenActive ? 'blur' : ''}`}>
        <div className="left-column">
          <div className="image-capture mt-5">
            <WebLiveCapture 
              onViolation={handleViolation} 
              isEnabled={true} // Always enabled
              captureInterval={5000} // Capture every 5 seconds
            />
          </div>
          <div className="exam-details">
            <h3 className="title-heading">Student Details</h3>
            <div className="details">
              <h4 className="student-id">Student ID: {studentID}</h4>
              <h4 className="student-email">Student Email: {studentEmail}</h4>
            </div>
          </div>
        </div>

        <div className="embedded-form">
          <div className="form" id="form-blur">
            <h2 className="title-heading">{examName}</h2>
            <iframe
              title={examName}
              className="form-link"
              src={`${formLink}?embedded=true`}
            >
              Form
            </iframe>
            <div className="responsive-message">
              <h1>Please join via a Laptop/PC for best performance</h1>
            </div>
          </div>
        </div>

        <div className="timer">
          <Timer initialMinute={duration} />
        </div>
      </div>

      {!isFullScreenActive && (
        <div className="fullscreen-button-container">
          <button className="btn-fullscreen" onClick={enterFullScreen}>
            Enter Full Screen
          </button>
        </div>
      )}
    </>
  );
};

export default Exam;