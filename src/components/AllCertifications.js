import React from "react";
import Certifications from "./Certifications";

const AllCertifications = () => {
	return (
		<div className="AllCertifications">
			<h2>Certifications</h2>
			<div className="programming">
				<h3>Programming</h3>
				<div className="container">
					<div className="row gy-4 certifications">
						<div className="col-md-3">
							<div className="card h-100">
								<div className="card-body p-4">
									<Certifications
										certification_company="SheCodes"
										certification_link="https://www.shecodes.io/certificates/503e5c382a98db1e577c4584c7a140de"
										certification_name="React Development"
										certification_date="Nov 25, '26"
										certification_skills="React.js, Git, & Hosting"
										certification_description="I learned how to use React.js by creating a weather app."
									/>
								</div>
							</div>
						</div>
						<div className="col-md-3">
							<div className="card h-100">
								<div className="card-body p-4">
									<Certifications
										certification_company="SheCodes"
										certification_link="https://www.shecodes.io/certificates/fa4cdb937235425099235954392866f5"
										certification_name="Advanced Responsive Web Development"
										certification_date="Sep 15, '24"
										certification_skills="Responsive, SEO, & Git"
										certification_description="I became more familiar with responsive web development by creating a travel website."
									/>
								</div>
							</div>
						</div>
						<div className="col-md-3">
							<div className="card h-100">
								<div className="card-body p-4">
									<Certifications
										certification_company="SheCodes"
										certification_link="https://www.shecodes.io/certificates/1585dd842fba5ddecc4c85cd8ff2a4a9"
										certification_name="Web Development"
										certification_date="Nov 29, '23"
										certification_skills="Responsive, SEO, & Git"
										certification_description="I was introduced to responsive web development by creating a portfolio website."
									/>
								</div>
							</div>
						</div>
						<div className="col-md-3">
							<div className="card h-100">
								<div className="card-body p-4">
									<Certifications
										certification_company="SheCodes"
										certification_link="https://www.shecodes.io/certificates/2d830eb3550b1ec02df628dc097a373c"
										certification_name="Web Development"
										certification_date="Aug 10, '23"
										certification_skills="API, GitHub, & Hosting"
										certification_description="I became more familiar with APIs by creating a world clock app."
									/>
								</div>
							</div>
						</div>
						<div className="col-md-3">
							<div className="card h-100">
								<div className="card-body p-4">
									<Certifications
										certification_company="SheCodes"
										certification_link="https://www.shecodes.io/certificates/9c42790b926dbfc427bdf0e60aaca066"
										certification_name="Web Development"
										certification_date="Aug 8, '23"
										certification_skills="API, GitHub, & Hosting"
										certification_description="I was introduced to APIs by creating a vanilla weather app."
									/>
								</div>
							</div>
						</div>
						<div className="col-md-3">
							<div className="card h-100">
								<div className="card-body p-4">
									<Certifications
										certification_company="SheCodes"
										certification_link="https://www.shecodes.io/certificates/5772ca261fdd6326791823098a2957c7"
										certification_name="Introduction to Coding"
										certification_date="Jun 24, '23"
										certification_skills="HTML, CSS, & JS"
										certification_description="I became more familiar with JS by creating a landing page with a light and dark theme toggle."
									/>
								</div>
							</div>
						</div>
						<div className="col-md-3">
							<div className="card h-100">
								<div className="card-body p-4">
									<Certifications
										certification_company="SheCodes"
										certification_link="https://www.shecodes.io/certificates/18b17a33cc70b5a7edcdbad18c52874c"
										certification_name="Introduction to Coding"
										certification_date="Jun 23, '23"
										certification_skills="HTML, CSS, & JS"
										certification_description="I was introduced to front-end development by building a landing page."
									/>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="english">
				<h3>English</h3>
				<div className="container">
					<div className="row gx-4 certifications">
						<div className="col-md-4">
							<div className="card h-100">
								<div className="card-body p-4">
									<Certifications
										certification_company="International Baccalaureate"
										certification_link="#"
										certification_name="M21 English A Lang and Lit"
										certification_date="30 Jul, '21"
										certification_skills="English C1 & Media Literacy"
										certification_description="I theoretically engaged with English written and spoken media."
									/>
								</div>
							</div>
						</div>
						<div className="col-md-4">
							<div className="card h-100">
								<div className="card-body p-4">
									<Certifications
										certification_company="Nuffic"
										certification_link="#"
										certification_name="Junior tto Certificate"
										certification_date="22 Sep, '17"
										certification_skills="English C1 & intercultural communication"
										certification_description="Majority of my high school subjects as an underclassman were given in English. Moreover, I developed my intercultural communication skills by staying with a host family in Hastings and participating in an Exchange with Spanish students."
									/>
								</div>
							</div>
						</div>
						<div className="col-md-4">
							<div className="card h-100">
								<div className="card-body p-4">
									<Certifications
										certification_company="Anglia Examinations"
										certification_link="#"
										certification_name="Anglia Certificate of English ESOL International"
										certification_date="29 Jun, '17"
										certification_skills="English C1"
										certification_description="I achieved Distinction: 100% on listening, 88% on writing, and 74% on reading."
									/>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default AllCertifications;
