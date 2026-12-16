import React from "react";
import ProgrammingProjectsGroup from "./ProgrammingProjectsGroup";

import react_weather_app_pic from "../../pages/images/project_images/react_weather_app.png";
import chatquine from "../../pages/images/project_images/chatquine.jpeg";
import dh_tools_and_methods_website from "../../pages/images/project_images/dh_tools_and_methods_website.png";
import analysing_data_assignment_2 from "../../pages/images/project_images/analysing_data_assignment_2.png";
import ma_dh_thesis_v2 from "../../pages/images/project_images/ma_dh_thesis_v2.png";
import clock_app from "../../pages/images/project_images/clock_app.png";
import collecting_data_assignment_3_resubmission from "../../pages/images/project_images/collecting_data_assignment_3_resubmission.png";
import programming_portfolio from "../../pages/images/project_images/programming_portfolio.png";

const AllProgrammingProjects = () => {
	return (
		<div className="AllProgrammingProjects">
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
						<ProgrammingProjectsGroup
							image={ma_dh_thesis_v2}
							programming_project_company="UG"
							programming_project_name="Multi-Class Single-Label Classification Task"
							programming_project_skills="Python, Machine Learning, Statistics"
							programming_project_description="After examining 10 different models using 5-fold cross validation, I utilized the Bert-Base Uncased model to conduct a multi-class single label classification task."
							programming_project_live_link="#"
							programming_project_github_repo="https://github.com/Cameron-Meinsma/ma_dh_thesis_v2.git"
						/>
						<ProgrammingProjectsGroup
							image={analysing_data_assignment_2}
							programming_project_company="UG"
							programming_project_name="Linear Regression Calculation & Visualization"
							programming_project_skills="Python, Statistics, & Machine Learning"
							programming_project_description="I calculated and visualized the linear regression of a given data set."
							programming_project_live_link="#"
							programming_project_github_repo="https://github.com/Cameron-Meinsma/assignment_2_analysing_data.git"
						/>
						<ProgrammingProjectsGroup
							image={dh_tools_and_methods_website}
							programming_project_company="UG"
							programming_project_name="Network Analysis Website"
							programming_project_skills="Python, HTML, & CSS"
							programming_project_description="This website was built by me, and contains a network analysis in Gephi of data that I scraped using Selenium and BeautifulSoup in Python."
							programming_project_live_link="https://network-group-3.netlify.app/"
							programming_project_github_repo="https://github.com/Cameron-Meinsma/dh_tools_and_methods_website.git"
						/>
						<ProgrammingProjectsGroup
							image={clock_app}
							programming_project_company="SheCodes"
							programming_project_name="Clock App"
							programming_project_skills="HTML, JS, & CSS"
							programming_project_description="This app is capable of showing the time in one's own location as well as a few other given locations."
							programming_project_live_link="https://camerons-world-clock.netlify.app/"
							programming_project_github_repo="https://github.com/Cameron-Meinsma/world-clock.git"
						/>
						<ProgrammingProjectsGroup
							image={collecting_data_assignment_3_resubmission}
							programming_project_company="UG"
							programming_project_name="Data Webscraping & Visualization"
							programming_project_skills="Python, Selenium, BeautifulSoup"
							programming_project_description="I used Selenium and BeautifulSoup in Python, to scrape data and visualize it."
							programming_project_live_link="#"
							programming_project_github_repo="https://github.com/Cameron-Meinsma/Assignment_3_Resubmission.git"
						/>
						<ProgrammingProjectsGroup
							image={programming_portfolio}
							programming_project_company="Other"
							programming_project_name="Cameron Meinsma's Programming Portfolio Website"
							programming_project_skills="React.js, CSS, & HTML"
							programming_project_description="I am using React.js to build a programming portfolio website."
							programming_project_live_link="https://cameron-meinsma.netlify.app/"
							programming_project_github_repo="https://github.com/Cameron-Meinsma/cameron-meinsma.git"
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default AllProgrammingProjects;
