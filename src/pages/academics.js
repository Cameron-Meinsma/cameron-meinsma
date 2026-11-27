import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faGraduationCap,
	faBookOpen,
	faAward,
} from "@fortawesome/free-solid-svg-icons";

import uva_logo from "./images/uva_logo.png";
import rug_logo from "./images/rug_logo.png";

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
						<div className="container">
							<div className="row justify-content-evenly degrees">
								<div className="col-5 master-container">
									<img src={rug_logo} alt="University of Groningen Logo" />{" "}
									<span className="uni">University of Groningen</span>
									<br />
									<div className="degree-title">MA</div>{" "}
									<div className="degree-name">
										Communication & Information Studies
									</div>
									<br />
									<div className="degree-specialization">
										Digital Humanities
									</div>
									<br />
									<div className="degree-date">Sep '25 - Aug '26</div>
								</div>
								<div className="col-5 bachelor-container">
									<img src={uva_logo} alt="University of Amsterdam Logo" />{" "}
									<span className="uni">University of Amsterdam</span>
									<br />
									<div className="degree-title">BA</div>{" "}
									<div className="degree-name">Media and Information</div>
									<br />
									<div className="degree-specialization">
										Cultural Information Studies
									</div>
									<br />
									<div className="degree-date">Sep '21 - May '25</div>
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
