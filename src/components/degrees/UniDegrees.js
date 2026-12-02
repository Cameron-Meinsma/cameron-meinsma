import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faGraduationCap,
	faCalendarDays,
	faAward,
	faBarsProgress,
} from "@fortawesome/free-solid-svg-icons";
import "../css_components/UniDegrees.css";

const UniDegrees = ({
	uni_link,
	logo,
	alt,
	uni_name,
	degree_link,
	degree_title,
	degree_name,
	sepcialization,
	degree_date,
	cgpa,
	degree_skills,
}) => {
	return (
		<div className="UniDegrees">
			<div className="uni">
				<a href={uni_link} target="_blank" rel="noreferrer">
					<img src={logo} alt={alt} />{" "}
					<span className="uni-name">{uni_name}</span>
				</a>
			</div>
			<a href={degree_link} target="_blank" rel="noreferrer">
				<span className="degree-title">
					<FontAwesomeIcon icon={faGraduationCap} />
					{degree_title}
				</span>
				<br />
				<span className="degree-name">{degree_name}</span>
				<br />
				<span className="degree-specialization">{sepcialization}</span>
			</a>
			<div className="cgpa">
				<FontAwesomeIcon icon={faAward} />
				CGPA: {cgpa} / 10
			</div>
			<div className="degree-date">
				<FontAwesomeIcon icon={faCalendarDays} />
				{degree_date}
			</div>
			<div className="degree-skills">
				<FontAwesomeIcon icon={faBarsProgress} />
				Skills: {degree_skills}
			</div>
		</div>
	);
};

export default UniDegrees;
