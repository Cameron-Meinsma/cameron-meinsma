import React from "react";

import ProgrammingProjects from "./ProgrammingProjects";
import ProgrammingProjectImages from "./ProgrammingProjectImages";
import ProgrammingProjectsFooter from "./ProgrammingProjectsFooter";

import "../css_components/ProgrammingProjects.css";

const ProgrammingProjectsGroup = ({
	image,
	programming_project_company,
	programming_project_name,
	programming_project_skills,
	programming_project_description,
	programming_project_live_link,
	programming_project_github_repo,
}) => {
	return (
		<div className="col-md-4 ProgrammingProjectsGroup">
			<div className="card h-100">
				<ProgrammingProjectImages image={image} />
				<div className="card-body p-4">
					<ProgrammingProjects
						programming_project_company={programming_project_company}
						programming_project_name={programming_project_name}
						programming_project_skills={programming_project_skills}
						programming_project_description={programming_project_description}
					/>
				</div>
				<ProgrammingProjectsFooter
					programming_project_live_link={programming_project_live_link}
					programming_project_github_repo={programming_project_github_repo}
				/>
			</div>
		</div>
	);
};

export default ProgrammingProjectsGroup;
