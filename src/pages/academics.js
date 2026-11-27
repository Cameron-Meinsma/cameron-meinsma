import React from "react";
import UniDegrees from "../components/UniDegrees";

/* Images */
import uva_logo from "./images/uva_logo.png";
import rug_logo from "./images/rug_logo.png";

/* CSS */
import "./css_pages/academics.css";

const Academics = () => {
	return (
		<div className="Academics">
			<title>Academics</title>
			<div className="container-academics">
				<h1>Educational Background</h1>
				<h6>
					My academic background, both regarding university degrees as well as
					certificates which I have achieved outside of that. These diplomas and
					certificates have shaped me into the tech enthusiast that I am today.
				</h6>
				<div className="education-group">
					<div className="education">
						<h2>Education</h2>
						<div className="row justify-content-evenly degrees">
							<div className="col-5 degree-container">
								<UniDegrees
									uni_link="https://www.rug.nl/"
									logo={rug_logo}
									alt="University of Groningen"
									uni_name="University of Groningen"
									degree_link="https://www.rug.nl/masters/digital-humanities/"
									degree_title="Master of Arts"
									degree_name="Communication & Information Studies"
									sepcialization="Digital Humanities"
									date="Sep '25 - Aug '26"
									cgpa={7.65}
									degree_skills="Python, Machine Learning, & MySQL"
								/>
							</div>
							<div className="col-5 degree-container">
								<UniDegrees
									uni_link="https://www.uva.nl/en"
									logo={uva_logo}
									alt="University of Amsterdam"
									uni_name="University of Amsterdam"
									degree_link="https://www.uva.nl/en/bachelors/bachelorsprogrammes/media-and-information"
									degree_title="Bachelor of Arts"
									degree_name="Media and Information"
									sepcialization="Cultural Information Studies"
									cgpa={7.93}
									date="Sep '21 - May '25"
									degree_skills="Academic Research & Writing, & Python"
								/>
							</div>
						</div>
					</div>
					<div className="key-courses">
						<h3>Key courses</h3>
					</div>
				</div>
				<div className="certifications-group">
					<h2>Certifications</h2>
					<div className="programming">
						<h3>Programming</h3>
					</div>
					<div className="english">
						<h3>English</h3>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Academics;
