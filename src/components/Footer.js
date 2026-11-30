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
					<div className="col-md-6">
						<header>Technical Icon Attributions</header>
						<div className="container flaticon-attributions">
							<ul>
								<li>
									<a
										href="https://www.flaticon.com/free-icons/python-file"
										title="python file icons"
									>
										Python file icons created by Magnific - Flaticon
									</a>
								</li>
								<li>
									<a
										href="https://www.flaticon.com/free-icons/reactjs"
										title="reactjs icons"
									>
										Reactjs icons created by iconizerapp - Flaticon
									</a>
								</li>
								<li>
									<a
										href="https://www.flaticon.com/free-icons/html-5"
										title="html 5 icons"
									>
										Html 5 icons created by Mayor Icons - Flaticon
									</a>
								</li>
								<li>
									<a
										href="https://www.flaticon.com/free-icons/html"
										title="html icons"
									>
										Html icons created by Magnific - Flaticon
									</a>
								</li>
								<li>
									<a
										href="https://www.flaticon.com/free-icons/js"
										title="js icons"
									>
										Js icons created by Kreev Studio - Flaticon
									</a>
								</li>
								<li>
									<a
										href="https://www.flaticon.com/free-icons/mysql-database"
										title="mysql database icons"
									>
										Mysql database icons created by Fantasyou - Flaticon
									</a>
								</li>
								<li>
									<a
										href="https://www.flaticon.com/free-icons/automation"
										title="automation icons"
									>
										Automation icons created by Muhammad_Usman - Flaticon
									</a>
								</li>
								<li>
									<a
										href="https://www.flaticon.com/free-icons/api"
										title="api icons"
									>
										API icons created by Candy Design - Flaticon
									</a>
								</li>
								<li>
									<a
										href="https://www.flaticon.com/free-icons/commit-git"
										title="commit git icons"
									>
										Commit git icons created by Afian Rochmah Afif - Flaticon
									</a>
								</li>
								<li>
									<a
										href="https://www.flaticon.com/free-icons/github"
										title="github icons"
									>
										Github icons created by Pixel perfect - Flaticon
									</a>
								</li>
							</ul>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Footer;
