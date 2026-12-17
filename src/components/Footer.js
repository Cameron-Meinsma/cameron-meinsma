import React from "react";

/* Images */
import cm_husky_logo from "../pages/images/my_icons/cm_husky_logo.png";
import white_github_logo from "../pages/images/my_icons/white_github_logo.png";
import white_linkedin_logo from "../pages/images/my_icons/white_linkedin_logo.png";
import white_email_logo from "../pages/images/my_icons/white_email_logo.png";

/* css */
import "./css_components/Footer.css";

const Footer = () => {
	return (
		<div className="Footer">
			<div className="container">
				<div className="row">
					<div className="col-md-4 text-start personal-info">
						<img src={cm_husky_logo} alt="Cameron Meinsma's Husky Logo" />
						<span className="footer-name">Cameron Meinsma</span>
					</div>
					<div className="col-md-5 d-flex align-items-center justify-content-center copyright-text">
						&copy; Cameron Meinsma, 2026. All rights reserved.
					</div>
					<div className="col-md-3 text-end contact-links">
						<a
							className="btn github"
							target="_blank"
							href="https://github.com/Cameron-Meinsma"
							rel="noreferrer"
						>
							<img src={white_github_logo} alt="GitHub Logo" />
						</a>
						<a
							className="btn linkedin"
							target="_blank"
							href="https://linkedin.com/in/cameron-meinsma"
							rel="noreferrer"
						>
							<img src={white_linkedin_logo} alt="LinkedIn Logo" />
						</a>
						<a
							className="btn email"
							target="_blank"
							href="mailto:cameronmeinsma@gmail.com"
							rel="noreferrer"
						>
							<img src={white_email_logo} alt="Email Icon" />
						</a>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Footer;
