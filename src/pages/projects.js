import React from "react";
import AllProgrammingProjects from "../components/AllProgrammingProjects";

/* css */
import "./css_pages/projects.css";

const Projects = () => {
	return (
		<div className="Projects">
			<title>Projects</title>
			<div className="container-projects">
				<div className="row row-spacing">
					<div className="col row-spacing"></div>
				</div>
				<div className="row justify-content-around project-background-row">
					<div className="col-7 project-background-col">
						<h1>Projects</h1>
					</div>
				</div>
				<h6>
					These programming projects have elevated my programming skills
					throughout the years.
				</h6>
				Master:
				<ul>
					<li>Assignment_3_Resubmission (Collecticting Data)</li>
					<li>
						dh_tools_and_methods_website (Digital Humanities: Tools and Methods)
					</li>
					<li>
						dh_tools_and_methods_group_project (Digital Humanities: Tools and
						Methods)
					</li>
					<li>assignment_2_analysing_data (Analysing Data)</li>
					<li>ma_dh_thesis_v2</li>
				</ul>
				Bachelor:
				<ul>
					<li>ChatQuine</li>
				</ul>
				SheCodes:
				<ul>
					<li>world-clock</li>
				</ul>
				<AllProgrammingProjects />
			</div>
		</div>
	);
};

export default Projects;
