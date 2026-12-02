import React from "react";
import AllUniDegrees from "../components/degrees/AllUniDegrees";
import AllKeyCourses from "../components/courses/AllKeyCourses";
import AllCertifications from "../components/certifications/AllCertifications";

/* CSS */
import "./css_pages/academics.css";

const Academics = () => {
	return (
		<div className="Academics">
			<title>Academics</title>
			<div className="container-academics">
				<div className="row row-spacing">
					<div className="col row-spacing"></div>
				</div>
				<div className="row justify-content-around academic-background-row">
					<div className="col-7 academic-background-col">
						<h1>Academic Background</h1>
					</div>
				</div>
				<h6>
					These diplomas and certificates have shaped me into the tech
					enthusiast that I am today.
				</h6>
				<div className="education-group">
					<AllUniDegrees />
					<AllKeyCourses />
				</div>
				<div className="certifications-group">
					<AllCertifications />
				</div>
			</div>
		</div>
	);
};

export default Academics;
