import React from "react";

/* css */
import "./css_pages/index.css";

const Home = () => {
	return (
		<div className="Home">
			<title>Home</title>
			<h1>Cameron Meinsma</h1>
			<h6 className="sub-heading">
				MA Digital Humanities | Python & Front-End Development Experience
			</h6>
			<p className="introduction-text">
				I am an aspiring full-stack developer with data analysis experience.
				<br />
				This Portfolio showcases the projects that I have been working on and
				the academic ways in which I am trying to elevate my programming skills.
			</p>

			<div className="container projects-contact-btns">
				<div className="row justify-content-around gx-3">
					<a
						className="btn col-5 go-to-projects"
						href="/projects"
						rel="noreferrer"
					>
						Check Out My Projects!
					</a>

					<a
						className="btn col-5 go-to-contact"
						href="/contact"
						rel="noreferrer"
					>
						Let's Get In Contact!
					</a>
				</div>
			</div>
			<div className="current-projects">
				<h3>Current Projects</h3>
				<h6>This Portfolio Website</h6>
				<ul>
					<li># TODO: Update the 'Contact' page to include a 'form'</li>
					<li># TODO: Update the 'footer'</li>
					<li># TODO: Update the 'Home' page</li>
					<li># TODO: Update styling</li>
					<li># TODO: Optimize it for mobile</li>
				</ul>
			</div>
		</div>
	);
};

export default Home;
