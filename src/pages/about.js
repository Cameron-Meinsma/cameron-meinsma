import React from "react";
import TechSkillsIcons from "../components/TechSkillsIcons";

/* css */
import "./css_pages/about.css";

const About = () => {
	return (
		<div className="About">
			<title>About</title>
			<h1>About</h1>
			<h6 className="sub-heading">
				I am a recent MA Digital Humanities graduate with a passion for
				full-stack development.
			</h6>
			<div className="about-me">
				<h2>About Me</h2>
				<p>
					Hey, I am Cameron Meinsma! I recently graduated with an MA Digital
					Humanities from the University of Groningen (UG). This means that I
					used programming and statistics to conduct humanities research. In
					other words, it is a bridge between STEM and the Humanities.
				</p>
				<p>
					Before my master's, I was enrolled in the BA Media and Information at
					the University of Amsterdam (UvA). This gave me a good theoretical
					foundation regarding contemporary media such as algorithms, AI, big
					data, and social media.
				</p>
				<p>
					In university, using Python and MySQL was quite common. This sparked
					my interest in back-end development.
				</p>
				<p>
					Outside of university, I have developed my front-end development
					skills by enrolling in a front-end development bootcamp.
				</p>
				<p>
					Thus, it should not come as a surprise that I have a passion for
					full-stack development, seeing as neither my degrees nor I, limited
					oneselves to solely one field.
				</p>
			</div>
			<div className="container technical-skills">
				<h2>Technical Skills</h2>
				<TechSkillsIcons />
			</div>
		</div>
	);
};

export default About;
