import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faAward,
	faBarsProgress,
	faCalendarDays,
} from "@fortawesome/free-solid-svg-icons";

import "../css_components/Certifications.css";

const Certifications = ({
	certification_link,
	certification_name,
	certification_company,
	certification_date,
	certification_skills,
	certification_description,
}) => {
	let certification_company_badge = null;
	if (certification_company === "SheCodes") {
		certification_company_badge = (
			<div className="badge certification-company certification-company-shecodes">
				{certification_company}
			</div>
		);
	} else if (certification_company === "Nuffic") {
		certification_company_badge = (
			<div className="badge uni-taught certification-company certification-company-nuffic">
				{certification_company}
			</div>
		);
	} else if (certification_company === "Anglia Examinations") {
		certification_company_badge = (
			<div className="badge uni-taught certification-company certification-company-anglia-examinations">
				{certification_company}
			</div>
		);
	} else {
		certification_company_badge = (
			<div className="badge uni-taught certification-company certification-company-international-baccalaureate">
				{certification_company}
			</div>
		);
	}

	let certification_link_state = null;
	if (certification_link === "#") {
		certification_link_state = (
			<div className="certification">
				<FontAwesomeIcon icon={faAward} />
				<span className="certification-name">{certification_name}</span>
			</div>
		);
	} else {
		certification_link_state = (
			<div className="certification">
				<a href={certification_link} target="_blank" rel="noreferrer">
					<FontAwesomeIcon icon={faAward} />
					<span className="certification-name">{certification_name}</span>
				</a>
			</div>
		);
	}

	return (
		<div className="Certifications">
			{certification_company_badge}
			{certification_link_state}
			<div className="certification-date">
				<FontAwesomeIcon icon={faCalendarDays} />
				{certification_date}
			</div>
			<div className="certification-skills">
				<FontAwesomeIcon icon={faBarsProgress} />
				Skills: {certification_skills}
			</div>
			<div className="certification-description">
				{certification_description}
			</div>
		</div>
	);
};

export default Certifications;
