import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserGraduate } from "@fortawesome/free-solid-svg-icons";

import "./css_pages/academics.css";

const Academics = () => {
	const graduation = <FontAwesomeIcon icon={faUserGraduate} />;

	return (
		<div className="Academics">
			<title>Academics</title>
			<div className="container-academics">
				<h1>Educational Background {graduation}</h1>
				<div className="education-group">
					<div className="education">
						<h2>Education</h2>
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
