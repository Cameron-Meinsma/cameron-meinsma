import React, { useState } from "react";

import Certifications from "./Certifications";
import CertificationsFooter from "./CertificationsFooter";

import "../css_components/Certifications.css";

const CertificationsGroup = ({
	certification_company,
	certification_link,
	certification_name,
	certification_date,
	certification_skills,
	certification_description,
}) => {
	const [visibility, setVisibility] = useState(false);

	function changeVisibility() {
		if (visibility === false) {
			setVisibility(true);
		} else {
			setVisibility(false);
		}
	}

	return (
		<div className="col-md-4 CertificationsGroup">
			<div className="card h-100">
				<div className="card-body p-4">
					<Certifications
						certification_company={certification_company}
						certification_link={certification_link}
						certification_name={certification_name}
						certification_date={certification_date}
						certification_skills={certification_skills}
						certification_description={certification_description}
						visibility={visibility}
					/>
				</div>
				<CertificationsFooter changeVisibility={changeVisibility} />
			</div>
		</div>
	);
};

export default CertificationsGroup;
