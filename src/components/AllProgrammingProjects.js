import React from "react";
import ProgrammingProjectsGroup from "./ProgrammingProjectsGroup";

import react_weather_app_pic from "../pages/images/react_weather_app.png";
import chatquine from "../pages/images/chatquine.jpeg";

const AllProgrammingProjects = () => {
	return (
		<div className="AllProgrammingProjects">
			<h2>Programming Projects</h2>
			<div className="uni-projects">
				<div className="container">
					<div className="row gy-4 programming-projects">
						<ProgrammingProjectsGroup
							image={react_weather_app_pic}
							programming_project_company="SheCodes"
							programming_project_name="React Weather App"
							programming_project_skills="React.js, API, & CSS"
							programming_project_description="This app displays the weather forecast for the next 7 days, including today. Moreover, it has a toggle to switch between metric and imperial, and it has a built-in city search engine."
							programming_project_live_link="https://cameron-react-weather-app.netlify.app/"
							programming_project_github_repo="https://github.com/Cameron-Meinsma/react-weather-app.git"
						/>
						<ProgrammingProjectsGroup
							image={chatquine}
							programming_project_company="UvA"
							programming_project_name="ChatQuine Chatbot"
							programming_project_skills="CSS, JS, & API"
							programming_project_description="This chatbot utilizes the OpenAI API to emulate the thoughts of American Philosopher and Logician Willard Van Orman Quine."
							programming_project_live_link="#"
							programming_project_github_repo="https://github.com/Cameron-Meinsma/ChatQuine.git"
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default AllProgrammingProjects;
