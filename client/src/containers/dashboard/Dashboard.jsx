import React from 'react';
import { CopyLink, Navbar } from '../../components';
import Footer from './../../components/footer/Footer';
import './dashboard.css';

const mockTests = [
	{
		name: 'Periodic Test - DBMS',
		link: 'asd-qwvs-dfs',
		time: '20/01/2022 17:30'
	},
	{
		name: 'Periodic Test - OSLT',
		link: 'pbl-dfse-phd',
		time: '21/01/2022 17:30'
	},
	{
		name: 'Periodic Test - SPCC',
		link: 'fhh-dfgg-aee',
		time: '22/01/2022 17:30'
	}
];

const Dashboard = () => {
	return (<>
		<div className="section-type admin-dashboard mb-5">
			<Navbar />

			<h1 className="title-heading" style={{ marginTop: '130px' }}>Admin Dashbaord</h1>

			<div className="test-dashboard">
				<h2 className="title-heading">Tests</h2>

				<div className="test-items">
					{mockTests.map((test) => (
						<div className="test-item">
							<h4 className="test-time">{test.time}</h4>

							<h4 className="test-name">
								<a href="/status">{test.name}</a>
							</h4>

							<CopyLink link={test.link} />
						</div>
					))}
				</div>
			</div>
		</div> 	<Footer/>  </>
	);
};

export default Dashboard;
