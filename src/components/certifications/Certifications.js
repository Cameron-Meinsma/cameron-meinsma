import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faAward,
	faBarsProgress,
	faCalendarDays,
} from "@fortawesome/free-solid-svg-icons";

const Certifications = ({
	certification_company,
	certification_link,
	certification_name,
	certification_date,
	certification_skills,
	certification_description,
	visibility,
}) => {
	let certification_company_badge = null;
	if (certification_company === "SheCodes") {
		certification_company_badge = (
			<div className="badge certification-company certification-company-shecodes">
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
			{visibility && (
				<div className="certification-description">
					{certification_description}
				</div>
			)}
		</div>
	);
};

export default Certifications;
