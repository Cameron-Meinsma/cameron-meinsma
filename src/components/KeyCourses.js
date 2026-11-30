import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faAward,
	faBarsProgress,
	faBookBookmark,
} from "@fortawesome/free-solid-svg-icons";

import "./css_components/KeyCourses.css";

const KeyCourses = ({
	uni_taught,
	course_catalogue_link,
	course_name,
	gpa,
	course_skills,
	course_description,
}) => {
	const [isVisible, setIsVisible] = useState(false);

	let uni_taught_badge = null;
	if (uni_taught === "UvA") {
		uni_taught_badge = (
			<span className="badge uni-taught uni-taught-uva">{uni_taught}</span>
		);
	} else {
		uni_taught_badge = (
			<span className="badge uni-taught uni-taught-ug">{uni_taught}</span>
		);
	}

	return (
		<div className="KeyCourses">
			{uni_taught_badge}
			<div className="course">
				<a href={course_catalogue_link} target="_blank" rel="noreferrer">
					<FontAwesomeIcon icon={faBookBookmark} />
					<span className="course-name">{course_name}</span>
				</a>
			</div>
			<div className="gpa">
				<FontAwesomeIcon icon={faAward} />
				GPA: {gpa} / 10
			</div>
			<div className="course-skills">
				<FontAwesomeIcon icon={faBarsProgress} />
				Skills: {course_skills}
			</div>
			{isVisible && (
				<div className="course-description">{course_description}</div>
			)}
			<button onClick={() => setIsVisible(!isVisible)}>
				{isVisible ? "Hide Description" : "Show Description"}
			</button>
		</div>
	);
};

export default KeyCourses;
