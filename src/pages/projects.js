import React from "react";
import AllProgrammingProjects from "../components/programming_projects/AllProgrammingProjects";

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
				<AllProgrammingProjects />
			</div>
		</div>
	);
};

export default Projects;
