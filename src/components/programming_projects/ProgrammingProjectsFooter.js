import React from "react";
import "../css_components/ProgrammingProjects.css";

const ProgrammingProjectsFooter = ({
	programming_project_live_link,
	programming_project_github_repo,
}) => {
	let programming_project_links_state = null;
	if (programming_project_live_link === "#") {
		programming_project_links_state = (
			<div className="container programming-project-links align-text-bottom">
				<div className="row gx-3">
					<a
						className="btn col-12 github"
						href={programming_project_github_repo}
						target="_blank"
						rel="noreferrer"
					>
						GitHub
					</a>
				</div>
			</div>
		);
	} else {
		programming_project_links_state = (
			<div className="container programming-project-links align-text-bottom">
				<div className="row gx-3 justify-content-between">
					<a
						className="btn col-5 github"
						href={programming_project_github_repo}
						target="_blank"
						rel="noreferrer"
					>
						GitHub
					</a>

					<a
						className="btn col-5 live-demo"
						href={programming_project_live_link}
						target="_blank"
						rel="noreferrer"
					>
						Demo
					</a>
				</div>
			</div>
		);
	}
	return (
		<div className="ProgrammingProjectsFooter">
			<div className="card-footer">
				<div className="tile-footer">{programming_project_links_state}</div>
			</div>
		</div>
	);
};

export default ProgrammingProjectsFooter;
