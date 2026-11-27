import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faGraduationCap,
	faBookOpen,
	faAward,
} from "@fortawesome/free-solid-svg-icons";

import "./css_pages/academics.css";

const Academics = () => {
	return (
		<div className="Academics">
			<title>Academics</title>
			<div className="container-academics">
				<h1>Educational Background</h1>
				<div className="education-group">
					<div className="education">
						<h2>Education {<FontAwesomeIcon icon={faGraduationCap} />}</h2>
						<div className="degrees">
							<div className="row">
								<div className="col-6 master">
									<div className="master-container">
										<span className="degree-title">Master of Arts</span>
										<br />
										<span className="degree-name">
											Communication & Information Studies
										</span>
										<br />
										<span className="degree-specialization">
											Digital Humanities
										</span>
									</div>
								</div>
								<div className="col-6 bachelor">
									<div className="bachelor-container">
										<span className="degree-title">Bachelor of Arts</span>
										<br />
										<span className="degree-name">Media and Information</span>
										<br />
										<span className="degree-specialization">
											Cultural Information Studies
										</span>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className="key-courses">
						<h3>Key courses {<FontAwesomeIcon icon={faBookOpen} />}</h3>
					</div>
				</div>
				<div className="certifications-group">
					<h2>Certifications {<FontAwesomeIcon icon={faAward} />}</h2>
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
