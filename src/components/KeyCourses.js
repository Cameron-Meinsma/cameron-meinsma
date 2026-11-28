import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faCalendarDays,
	faAward,
	faBarsProgress,
	faBookBookmark,
} from "@fortawesome/free-solid-svg-icons";

import "./css_components/KeyCourses.css";

const KeyCourses = ({
	course_catalogue_link,
	course_name,
	gpa,
	course_skills,
	course_description,
}) => {
	return (
		<div className="KeyCourses">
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
			<div className="course-description">{course_description}</div>
		</div>
	);
};

export default KeyCourses;
