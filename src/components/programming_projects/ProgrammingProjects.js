import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faBarsProgress,
	faDiagramProject,
} from "@fortawesome/free-solid-svg-icons";

const ProgrammingProjects = ({
	programming_project_company,
	programming_project_name,
	programming_project_skills,
	programming_project_description,
}) => {
	let programming_project_badge = null;
	if (programming_project_company === "SheCodes") {
		programming_project_badge = (
			<div className="badge programming-project-company programming-project-company-shecodes">
				{programming_project_company}
			</div>
		);
	} else if (programming_project_company === "UvA") {
		programming_project_badge = (
			<div className="badge programming-project-company programming-project-company-uva">
				{programming_project_company}
			</div>
		);
	} else if (programming_project_company === "UG") {
		programming_project_badge = (
			<div className="badge programming-project-company programming-project-company-ug">
				{programming_project_company}
			</div>
		);
	} else {
		programming_project_badge = (
			<div className="badge programming-project-company programming-project-company-other">
				{programming_project_company}
			</div>
		);
	}

	return (
		<div className="ProgrammingProjects">
			{programming_project_badge}
			<div className="programming-project-name">
				<FontAwesomeIcon icon={faDiagramProject} />
				{programming_project_name}
			</div>
			<div className="programming-project-skills">
				<FontAwesomeIcon icon={faBarsProgress} />
				Skills: {programming_project_skills}
			</div>
			<div className="programming-project-description">
				{programming_project_description}
			</div>
		</div>
	);
};

export default ProgrammingProjects;
