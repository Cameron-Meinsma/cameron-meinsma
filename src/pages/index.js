import React from "react";

/* css */
import "./css_pages/index.css";

const Home = () => {
	return (
		<div className="Home">
			<title>Home</title>
			<h1>Cameron Meinsma</h1>
			<h6 className="sub-heading">
				MA Digital Humanities Graduate & Aspiring Full-Stack Developer
			</h6>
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
					<li>
						# TODO: Make the 'Show Description' buttons stick to the bottom of
						the cards.
					</li>
					<li>
						# TODO: Add 'Show Description' buttons to the 'Certifications' cards
					</li>
					<li># TODO: Update the 'Contact' page to include a 'form'</li>
					<li># TODO: Update the 'footer'</li>
					<li># TODO: Update the 'navbar'</li>
					<li># TODO: Update the 'Home' page</li>
					<li># TODO: Update styling</li>
					<li># TODO: Update the README.md</li>
					<li># TODO: Update the badges</li>
					<li># TODO: Optimize it for mobile</li>
				</ul>
			</div>
		</div>
	);
};

export default Home;
