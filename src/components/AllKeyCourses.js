import React from "react";
import KeyCourses from "../components/KeyCourses";

const AllKeyCourses = () => {
	return (
		<div className="AllKeyCourses">
			<h3>Key Courses</h3>
			<div className="container">
				<div className="row gy-4 courses">
					<div className="col-md-4">
						<div className="card h-100">
							<div className="card-body p-4">
								<KeyCourses
									uni_taught="UvA"
									course_catalogue_link="https://coursecatalogue.uva.nl/nl/vakken/2023/1/44806"
									course_name="Data Representations, Tools and Techniques"
									gpa={10}
									course_skills="UNIX, MySQL, & HTML"
									course_description="I learned how to manipulate data using UNIX and MySQL."
								/>
							</div>
						</div>
					</div>
					<div className="col-md-4">
						<div className="card h-100">
							<div className="card-body p-4">
								<KeyCourses
									uni_taught="UvA"
									course_catalogue_link="https://coursecatalogue.uva.nl/en/courses/2022/1/36497"
									course_name="Digital Humanities Lab"
									gpa={9.4}
									course_skills="CSS, JS, & HTML"
									course_description="I programmed an AI chatbot, using the OpenAI API, which emulated the thoughts of American philosopher and logician Willard Van Orman Quine."
								/>
							</div>
						</div>
					</div>
					<div className="col-md-4">
						<div className="card h-100">
							<div className="card-body p-4">
								<KeyCourses
									uni_taught="UvA"
									course_catalogue_link="https://coursecatalogue.uva.nl/en/courses/2021/1/31507"
									course_name="Doing Media Studies 2"
									gpa={9}
									course_skills="Python"
									course_description="I completed every assignment available in the 'Automate the Boring Stuff with Python' book."
								/>
							</div>
						</div>
					</div>
					<div className="col-md-4">
						<div className="card h-100">
							<div className="card-body p-4">
								<KeyCourses
									uni_taught="UG"
									course_catalogue_link="https://ocasys.rug.nl/2025-2026/catalog/course/LHU001M05"
									course_name="Analyzing Data"
									gpa={8.8}
									course_skills="Python & Statistics"
									course_description="I used Python to perform data analyses."
								/>
							</div>
						</div>
					</div>
					<div className="col-md-4">
						<div className="card h-100">
							<div className="card-body p-4">
								<KeyCourses
									uni_taught="UG"
									course_catalogue_link="https://ocasys.rug.nl/2025-2026/catalog/course/LHU011M05"
									course_name="Digital Humanities: Tools and Methods"
									gpa={8.7}
									course_skills="Python, HTML, & CSS"
									course_description="I built a website to visualize network data which I had scraped using Python."
								/>
							</div>
						</div>
					</div>
					<div className="col-md-4">
						<div className="card h-100">
							<div className="card-body p-4">
								<KeyCourses
									uni_taught="UG"
									course_catalogue_link="https://ocasys.rug.nl/2025-2026/catalog/course/LHU012M05"
									course_name="Collecting Data"
									gpa={8.3}
									course_skills="Python"
									course_description="I scraped and visualized multiple websites using Selenium and BeautifulSoup."
								/>
							</div>
						</div>
					</div>
					<div className="col-md-4">
						<div className="card h-100">
							<div className="card-body p-4">
								<KeyCourses
									uni_taught="UvA"
									course_catalogue_link="https://coursecatalogue.uva.nl/nl/vakken/2023/1/43967"
									course_name="Programming 1"
									gpa={7.5}
									course_skills="C"
									course_description="I was introduced to C by following an adapted version of Harvard's CS50 course."
								/>
							</div>
						</div>
					</div>
					<div className="col-md-4">
						<div className="card h-100">
							<div className="card-body p-4">
								<KeyCourses
									uni_taught="UG"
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
			</div>
		</div>
	);
};

export default AllKeyCourses;
