import React from "react";
import UniDegrees from "./UniDegrees";

/* Images */
import uva_logo from "../pages/images/uva_logo.png";
import rug_logo from "../pages/images/rug_logo.png";

const AllUniDegrees = () => {
	return (
		<div className="AllUniDegrees">
			<div className="education">
				<h2>Education</h2>
				<div className="d-flex">
					<div className="row justify-content-center align-items-stretch degrees">
						<div className="col-md-4 display: flex">
							<div className="degree-container">
								<UniDegrees
									uni_link="https://www.rug.nl/"
									logo={rug_logo}
									alt="University of Groningen"
									uni_name="University of Groningen"
									degree_link="https://www.rug.nl/masters/digital-humanities/"
									degree_title="Master of Arts"
									degree_name="Communication & Information Studies"
									sepcialization="Digital Humanities"
									degree_date="Sep '25 - Aug '26"
									cgpa={7.65}
									degree_skills="Python, Machine Learning, & MySQL"
								/>
							</div>
						</div>
						<div className="col-md-4 display: flex">
							<div className="degree-container">
								<UniDegrees
									uni_link="https://www.uva.nl/en"
									logo={uva_logo}
									alt="University of Amsterdam"
									uni_name="University of Amsterdam"
									degree_link="https://www.uva.nl/en/bachelors/bachelorsprogrammes/media-and-information"
									degree_title="Bachelor of Arts"
									degree_name="Media and Information"
									sepcialization="Cultural Information Studies"
									cgpa={7.93}
									degree_date="Sep '21 - May '25"
									degree_skills="Academic Research & Writing, & Python"
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default AllUniDegrees;
