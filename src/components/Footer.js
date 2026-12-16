import React from "react";

/* css */
import "./css_components/Footer.css";

const Footer = () => {
	return (
		<div className="Footer">
			<h6>This portfolio is actively under construction</h6>
			<div className="container contact-btns">
				<div className="row">
					<div className="col-md-6 contact-links">
						<div>
							<a
								className="btn github"
								target="_blank"
								href="https://github.com/Cameron-Meinsma"
								rel="noreferrer"
							>
								GitHub
							</a>
						</div>
						<div>
							<a
								className="btn linkedin"
								target="_blank"
								href="https://linkedin.com/in/cameron-meinsma"
								rel="noreferrer"
							>
								LinkedIn
							</a>
						</div>
						<div>
							<a
								className="btn email"
								target="_blank"
								href="mailto:cameronmeinsma@gmail.com"
								rel="noreferrer"
							>
								Email
							</a>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Footer;
