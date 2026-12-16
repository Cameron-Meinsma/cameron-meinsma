import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-solid-svg-icons";

/* Images */
import cm_husky_logo from "../pages/images/my_icons/cm_husky_logo.png";

/* css */
import "./css_components/Footer.css";

const Footer = () => {
	return (
		<div className="Footer">
			<h6>This portfolio is actively under construction</h6>
			<div className="container contact-btns">
				<div className="row">
					<div className="col-md-4 personal-info">
						<div className="row">
							<div className="col-md-2">
								<img src={cm_husky_logo} alt="Cameron Meinsma's Husky Logo" />
							</div>
							<div className="col-md-10">
								<p className="footer-name">Cameron Meinsma</p>
							</div>
						</div>
						<div className="row">
							<div className="col">
								<p className="footer-introduction-text">
									MA Digital Humanities | Python & Front-End Development
									Experience
								</p>
							</div>
						</div>
						<div className="row">
							<div className="col-md-4 contact-links text-end">
								<a
									className="btn github"
									target="_blank"
									href="https://github.com/Cameron-Meinsma"
									rel="noreferrer"
								>
									<FontAwesomeIcon icon={faGithub} />
								</a>
								<a
									className="btn linkedin"
									target="_blank"
									href="https://linkedin.com/in/cameron-meinsma"
									rel="noreferrer"
								>
									LinkedIn
								</a>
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

					<div className="col-md-4 navigation-links text-end">
						<a className="btn" href="./">
							Home
						</a>
						<br />
						<a className="btn" href="./about">
							About
						</a>
						<br />
						<a className="btn" href="./academics">
							Academics
						</a>
						<br />
						<a className="btn" href="./projects">
							Projects
						</a>
						<br />
						<a className="btn" href="./contact">
							Contact
						</a>
					</div>
				</div>
				<div className="row">
					<div className="col-md-12 text-center copyright-text">
						&copy; Cameron Meinsma, 2026. All rights reserved.
					</div>
				</div>
			</div>
		</div>
	);
};

export default Footer;
