import React, { useState, useCallback, useRef } from 'react';
import Webcam from 'react-webcam';

const videoConstraints = {
  width: 450,
  height: 300,
  facingMode: 'user'
};

const WebcamCapture = () => {
  const webcamRef = useRef(null);
  const [capturedImage, setCapturedImage] = useState(null);

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    console.log('Captured image:', imageSrc);
    setCapturedImage(imageSrc);
  }, [webcamRef]);

  return (
    <>
      <div
        className="webcam-container"
        style={{
          width: '450px',
          height: '300px',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {capturedImage ? (
          <img
            src={capturedImage}
            alt="captured"
            style={{
              width: '450px',
              height: '300px',
              objectFit: 'cover'
            }}
          />
        ) : (
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={videoConstraints}
            style={{
              width: '450px',
              height: '300px',
              objectFit: 'cover'
            }}
          />
        )}
      </div>
      {/* Show the capture button only if no image is captured */}
      {!capturedImage && (
        <div className="webcam-buttons" style={{ marginTop: '10px', textAlign: 'center' }}>
          <button onClick={capture}>Capture photo</button>
        </div>
      )}
    </>
  );
};

export default WebcamCapture;
