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
	descriptionVisibility,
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
			<div className="card-body p-4">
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
			</div>
			<div className="card-footer KeyCoursesFooter">
				<div className="row gx-1">
					<button
						className="show-hide-description"
						onClick={() => setIsVisible(!isVisible)}
					>
						{isVisible ? "Hide Description" : "Show Description"}
					</button>
				</div>
			</div>
		</div>
	);
};

export default KeyCourses;
