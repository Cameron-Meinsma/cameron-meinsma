import React from "react";

/* css */
import "./css_pages/contact.css";

const Contact = () => {
	return (
		<div className="Contact">
			<title>Contact</title>
			<h1>Contact</h1>
			<h6 className="sub-heading">
				I am open to junior roles, traineeships, and tech chats!
			</h6>

			<div className="container contact-btns">
				<div className="row justify-content-around gx-3">
					<a
						className="btn col-3 github"
						target="_blank"
						href="https://github.com/Cameron-Meinsma"
						rel="noreferrer"
					>
						GitHub
					</a>
					<a
						className="btn col-3 linkedin"
						target="_blank"
						href="https://linkedin.com/in/cameron-meinsma"
						rel="noreferrer"
					>
						LinkedIn
					</a>
					<a
						className="btn col-3 email"
						target="_blank"
						href="mailto:cameronmeinsma@gmail.com"
						rel="noreferrer"
					>
						Email
					</a>
				</div>
			</div>
		</div>
	);
};

export default Contact;
