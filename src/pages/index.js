import React, { useState } from "react";

/* css */
import "./css_pages/index.css";

const Home = () => {
	const [isVisible, setIsVisible] = useState(false);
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
		</div>
	);
};

export default Home;
