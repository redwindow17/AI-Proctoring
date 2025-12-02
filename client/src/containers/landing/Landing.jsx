import React from 'react';
import { Navbar, CtaButton, CommonInput } from './../../components';
import Footer from './../../components/footer/Footer';

import './landing.css';

const featureList = [
	'Face Verification',
	'Multiple People Detection',
	'Voice Detection',
	'Devtools Check',
	'Full Screen Check',
	'Multiple Tabs Check'
];


	const handleJoinClick = (e) => {
	  e.preventDefault();
	  const element = document.documentElement;
	  // Attempt to request full-screen mode
	  if (element.requestFullscreen) {
		element.requestFullscreen()
		  .then(() => {
			// Once in full-screen mode, navigate to the exam page
			window.location.href = '/exam';
		  })
		  .catch((err) => {
			console.error('Error entering full-screen mode:', err);
			// Optionally, navigate even if full-screen fails
			window.location.href = '/exam';
		  });
	  } else {
		// Fallback navigation if full-screen API is not supported
		window.location.href = '/exam';
	  }
	};

const Landing = () => {
	return (
		<React.Fragment>
			<Navbar />

			<div className="section-type landing-page">

				<div className="landing-cta">
					<a href="/AdminLogin">
						<CtaButton text="Create a test" />
					</a>

					<p className="desc">OR</p>
					<div className="input-item unique-link">
						<CommonInput placeholderText="Unique test code" />
						<span className="join-link">
							<a href="/exam" className='btn-blue' onClick={handleJoinClick}>Join</a>
						</span>
					</div>
				</div>

				<div className="features-content">
					<div className="curr-heading ">
						<h2 className="title-heading">Features</h2>
					</div>

					<div className="all-features feature-bg">
						{featureList.map((it) => (
							<p className="single-feature p-3 ">{it}</p>
						))}
					</div>
				</div>
			<Footer />
			</div>
		</React.Fragment>
	);
};

export default Landing;
