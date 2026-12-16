import React from "react";

/* images */
import python_img from "../pages/images/my_icons/python_logo.png";
import html_img from "../pages/images/my_icons/html5_logo.png";
import css_img from "../pages/images/my_icons/css3_logo.png";
import js_img from "../pages/images/my_icons/javascript_logo.png";
import mysql_img from "../pages/images/my_icons/mysql_logo.png";
import react_img from "../pages/images/my_icons/react_js_logo.png";
import git_img from "../pages/images/my_icons/git_logo.png";
import github_img from "../pages/images/my_icons/github_logo.png";
import api_img from "../pages/images/my_icons/api_logo.png";
import machine_learning_img from "../pages/images/my_icons/machine_learning_logo.png";

const TechSkillsIcons = () => {
	return (
		<div className="TechSkillsIcons">
			<div className="row gy-4 courses">
				<div className="col-md-2">
					<div className="card h-100">
						<div className="text-center card-body p-4">
							<div>
								<btn>
									<img src={python_img} alt="Python Logo" />
									<div>Python</div>
								</btn>
							</div>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<btn>
								<img src={react_img} alt="React.js Logo" />
								<div>React.js</div>
							</btn>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<btn>
								<img src={html_img} alt="HTML5 Logo" />
								<div>HTML</div>
							</btn>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<btn>
								<img src={css_img} alt="CSS3 Logo" />
								<div>CSS</div>
							</btn>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<btn>
								<img src={js_img} alt="JavaScript Logo" />
								<div>JS</div>
							</btn>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<btn>
								<img src={mysql_img} alt="MySQL Logo" />
								<div>MySQL</div>
							</btn>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<btn>
								<img src={machine_learning_img} alt="Machine Learning Icon" />
								<div>ML</div>
							</btn>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<btn>
								<img src={api_img} alt="API Icon" />
								<div>API</div>
							</btn>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<btn>
								<img src={git_img} alt="Git Logo" />
								<div>Git</div>
							</btn>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<btn>
								<img src={github_img} alt="GitHub Logo" />
								<div>GitHub</div>
							</btn>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default TechSkillsIcons;
