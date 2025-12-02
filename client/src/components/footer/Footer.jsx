import React from 'react';
import './../../App.css';

const Footer = () => {
  return (
    <footer className="pt-4 pb-4">
      {/* Full-width horizontal line */}
      <div className="w-100">
      <hr className="full-width-hr" />
      </div>
      
      <div className="container mt-5">
        {/* Team Members */}
        <div className="row">
          <div className="col-12 d-flex justify-content-around">
            <a href="https://www.linkedin.com/in/halish-richard-j-4295a2270/" className="text-decoration-none">Halish Richard J</a>
            <a href="https://www.linkedin.com/in/ershad-ahamed-6676bb256/" className="text-decoration-none">Ershad Ahamed U</a>
            <a href="https://www.linkedin.com/in/sabarish-k-000b54249/" className="text-decoration-none">Sabarish K</a>
            <a href="https://www.linkedin.com/in/sam--charles--/" className="text-decoration-none">Sam Charles F</a>
          </div>
        </div>

        <div className="text-center mt-4">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} Final Year Project. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
