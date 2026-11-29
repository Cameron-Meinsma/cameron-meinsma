import React from "react";

/* images */
import python_img from "../pages/images/tech_skills/python.png";
import html_img from "../pages/images/tech_skills/html-5.png";
import css_img from "../pages/images/tech_skills/css-3.png";
import js_img from "../pages/images/tech_skills/technology.png";
import mysql_img from "../pages/images/tech_skills/mysql-database.png";
import react_img from "../pages/images/tech_skills/developer.png";
import git_img from "../pages/images/tech_skills/git.png";
import github_img from "../pages/images/tech_skills/github.png";
import api_img from "../pages/images/tech_skills/api.png";
import machine_learning_img from "../pages/images/tech_skills/deep-learning.png";

const TechSkillsIcons = () => {
	return (
		<div className="TechSkillsIcons">
			<div className="row gy-4 courses">
				<div className="col-md-2">
					<div className="card h-100">
						<div className="text-center card-body p-4">
							<div>
								<a
									href="https://www.flaticon.com/free-icons/python-file"
									target="_blank"
									rel="noreferrer"
									title="Python file icons created by Magnific - Flaticon"
								>
									<img
										src={python_img}
										alt="Python"
										title="Python file icons created by Magnific - Flaticon"
									/>
									<div>Python</div>
								</a>
							</div>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<a
								href="https://www.flaticon.com/free-icons/reactjs"
								target="_blank"
								rel="noreferrer"
								title="Reactjs icons created by iconizerapp - Flaticon"
							>
								<img
									src={react_img}
									alt="React.js"
									title="Reactjs icons created by iconizerapp - Flaticon"
								/>
								<div>React.js</div>
							</a>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<a
								href="https://www.flaticon.com/free-icons/html-5"
								target="_blank"
								rel="noreferrer"
								title="Html 5 icons created by Mayor Icons - Flaticon"
							>
								<img
									src={html_img}
									alt="HTML 5"
									title="Html 5 icons created by Mayor Icons - Flaticon"
								/>
								<div>HTML</div>
							</a>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<a
								href="https://www.flaticon.com/free-icons/html"
								target="_blank"
								rel="noreferrer"
								title="Html icons created by Magnific - Flaticon"
							>
								<img
									src={css_img}
									alt="CSS 3"
									title="Html icons created by Magnific - Flaticon"
								/>
								<div>CSS</div>
							</a>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<a
								href="https://www.flaticon.com/free-icons/js"
								target="_blank"
								rel="noreferrer"
								title="Js icons created by Kreev Studio - Flaticon"
							>
								<img
									src={js_img}
									alt="JS"
									title="Js icons created by Kreev Studio - Flaticon"
								/>
								<div>JS</div>
							</a>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<a
								href="https://www.flaticon.com/free-icons/mysql-database"
								target="_blank"
								rel="noreferrer"
								title="Mysql database icons created by Fantasyou - Flaticon"
							>
								<img
									src={mysql_img}
									alt="MySQL"
									title="Mysql database icons created by Fantasyou - Flaticon"
								/>
								<div>MySQL</div>
							</a>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<a
								href="https://www.flaticon.com/free-icons/automation"
								target="_blank"
								rel="noreferrer"
								title="Automation icons created by Muhammad_Usman - Flaticon"
							>
								<img
									src={machine_learning_img}
									alt="Machine Learning"
									title="Automation icons created by Muhammad_Usman - Flaticon"
								/>
								<div>ML</div>
							</a>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<a
								href="https://www.flaticon.com/free-icons/api"
								target="_blank"
								rel="noreferrer"
								title="Api icons created by Candy Design - Flaticon"
							>
								<img
									src={api_img}
									alt="API"
									title="Api icons created by Candy Design - Flaticon"
								/>
								<div>API</div>
							</a>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<a
								href="https://www.flaticon.com/free-icons/commit-git"
								target="_blank"
								rel="noreferrer"
								title="Commit-git icons created by Afian Rochmah Afif - Flaticon"
							>
								<img
									src={git_img}
									alt="Git"
									title="Commit-git icons created by Afian Rochmah Afif - Flaticon"
								/>
								<div>Git</div>
							</a>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="card h-100">
						<div className="card-body text-center p-4">
							<a
								href="https://www.flaticon.com/free-icons/github"
								target="_blank"
								rel="noreferrer"
								title="Github icons created by Pixel perfect - Flaticon"
							>
								<img
									src={github_img}
									alt="GitHub"
									title="Github icons created by Pixel perfect - Flaticon"
								/>
								<div>GitHub</div>
							</a>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default TechSkillsIcons;
