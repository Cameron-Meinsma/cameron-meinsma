import React, { useState } from "react";

import KeyCourses from "./KeyCourses";
import KeyCoursesFooter from "./KeyCoursesFooter";

import "../css_components/KeyCourses.css";

const KeyCoursesGroup = ({
	uni_taught,
	course_catalogue_link,
	course_name,
	gpa,
	course_skills,
	course_description,
}) => {
	const [visibility, setVisibility] = useState(false);

	function changeVisibility() {
		if (visibility === false) {
			setVisibility(true);
		} else {
			setVisibility(false);
		}
	}

	return (
		<div className="col-md-4 KeyCoursesGroup">
			<div className="card h-100">
				<div className="card-body p-4">
					<KeyCourses
						uni_taught={uni_taught}
						course_catalogue_link={course_catalogue_link}
						course_name={course_name}
						gpa={gpa}
						course_skills={course_skills}
						course_description={course_description}
						visibility={visibility}
					/>
				</div>
				<KeyCoursesFooter changeVisibility={changeVisibility} />
			</div>
		</div>
	);
};

export default KeyCoursesGroup;
