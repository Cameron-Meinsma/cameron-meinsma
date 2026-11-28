import React from "react";
import AllUniDegrees from "../components/AllUniDegrees";
import AllKeyCourses from "../components/AllKeyCourses";

/* CSS */
import "./css_pages/academics.css";

const Academics = () => {
	return (
		<div className="Academics">
			<title>Academics</title>
			<div className="container-academics">
				<h1>Academic Background</h1>
				<h6>
					These diplomas and certificates have shaped me into the tech
					enthusiast that I am today.
				</h6>
				<div className="education-group">
					<AllUniDegrees />
					<AllKeyCourses />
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
