import React from "react";
import UniDegrees from "../components/UniDegrees";
import KeyCourses from "../components/KeyCourses";

/* Images */
import uva_logo from "./images/uva_logo.png";
import rug_logo from "./images/rug_logo.png";

/* CSS */
import "./css_pages/academics.css";

const Academics = () => {
	return (
		<div className="Academics">
			<title>Academics</title>
			<div className="container-academics">
				<h1>Academic Background</h1>
				<h6>
					These diplomas and certificates have shaped me into the tech
					enthusiast that I am today.
				</h6>
				<div className="education-group">
					<div className="education">
						<h2>Education</h2>
						<div className="row justify-content-evenly degrees">
							<div className="col-5 degree-container">
								<UniDegrees
									uni_link="https://www.rug.nl/"
									logo={rug_logo}
									alt="University of Groningen"
									uni_name="University of Groningen"
									degree_link="https://www.rug.nl/masters/digital-humanities/"
									degree_title="Master of Arts"
									degree_name="Communication & Information Studies"
									sepcialization="Digital Humanities"
									degree_date="Sep '25 - Aug '26"
									cgpa={7.65}
									degree_skills="Python, Machine Learning, & MySQL"
								/>
							</div>
							<div className="col-5 degree-container">
								<UniDegrees
									uni_link="https://www.uva.nl/en"
									logo={uva_logo}
									alt="University of Amsterdam"
									uni_name="University of Amsterdam"
									degree_link="https://www.uva.nl/en/bachelors/bachelorsprogrammes/media-and-information"
									degree_title="Bachelor of Arts"
									degree_name="Media and Information"
									sepcialization="Cultural Information Studies"
									cgpa={7.93}
									degree_date="Sep '21 - May '25"
									degree_skills="Academic Research & Writing, & Python"
								/>
							</div>
						</div>
					</div>
					<div className="key-courses">
						<h3>Key courses</h3>
						<div className="row justify-content-evenly courses">
							<div className="col-5 course-container">
								<KeyCourses
									course_catalogue_link="https://coursecatalogue.uva.nl/nl/vakken/2023/1/44806"
									course_name="Data Representations, Tools and Techniques"
									gpa={10}
									course_skills="UNIX, MySQL, & HTML"
									course_description="I learned how to manipulate data using UNIX and MySQL."
								/>
							</div>
							<div className="col-5 course-container">
								<KeyCourses
									course_catalogue_link="https://coursecatalogue.uva.nl/en/courses/2022/1/36497"
									course_name="Digital Humanities Lab"
									gpa={9.4}
									course_skills="CSS, JS, & HTML"
									course_description="I programmed an AI chatbot, using the OpenAI API, which emulated the thoughts of American philosopher and logician Willard Van Orman Quine."
								/>
							</div>
							<div className="col-5 course-container">
								<KeyCourses
									course_catalogue_link="https://coursecatalogue.uva.nl/en/courses/2021/1/31507"
									course_name="Doing Media Studies 2"
									gpa={9}
									course_skills="Python"
									course_description="I completed every assignment available in the 'Automate the Boring Stuff with Python' book."
								/>
							</div>
							<div className="col-5 course-container">
								<KeyCourses
									course_catalogue_link="https://ocasys.rug.nl/2025-2026/catalog/course/LHU001M05"
									course_name="Analyzing Data"
									gpa={8.8}
									course_skills="Python & Statistics"
									course_description="I used Python to perform data analyses."
								/>
							</div>
							<div className="col-5 course-container">
								<KeyCourses
									course_catalogue_link="https://ocasys.rug.nl/2025-2026/catalog/course/LHU011M05"
									course_name="Digital Humanities: Tools and Methods"
									gpa={8.7}
									course_skills="Python, HTML, & CSS"
									course_description="I built a website to visualize network data which I had scraped using Python."
								/>
							</div>
							<div className="col-5 course-container">
								<KeyCourses
									course_catalogue_link="https://ocasys.rug.nl/2025-2026/catalog/course/LHU012M05"
									course_name="Collecting Data"
									gpa={8.3}
									course_skills="Python"
									course_description="I scraped and visualized multiple websites using Selenium and BeautifulSoup."
								/>
							</div>
							<div className="col-5 course-container">
								<KeyCourses
									course_catalogue_link="https://coursecatalogue.uva.nl/nl/vakken/2023/1/43967"
									course_name="Programming 1"
									gpa={7.5}
									course_skills="C"
									course_description="I was introduced to C by following an adapted version of Harvard's CS50 course."
								/>
							</div>
							<div className="col-5 course-container">
								<KeyCourses
									course_catalogue_link="https://ocasys.rug.nl/2025-2026/catalog/course/LHU010M05"
									course_name="Database Design"
									gpa={7.2}
									course_skills="MySQL & ER Model"
									course_description="I experienced the entire database design process by creating a database from scratch in the MySQL Workbench, starting from the conceptual model."
								/>
							</div>
						</div>
					</div>
				</div>
				<div className="certifications-group">
					<h2>Certifications</h2>
					<div className="programming">
						<h3>Programming</h3>
					</div>
					<div className="english">
						<h3>English</h3>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Academics;
