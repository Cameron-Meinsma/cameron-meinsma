import React, { useState } from "react";
import "../css_components/Certifications.css";

const CertificationsFooter = ({ changeVisibility }) => {
	const [visibility, setVisibility] = useState(false);

	function handleChange(event) {
		if (visibility === false) {
			setVisibility(true);
		} else {
			setVisibility(false);
		}
		changeVisibility(event.target.value);
	}

	let description_visibility_text = null;
	if (visibility === false) {
		description_visibility_text = <div>Show Description</div>;
	} else {
		description_visibility_text = <div>Hide Description</div>;
	}

	return (
		<div className="CertificationsFooter">
			<div className="card-footer">
				<div className="tile-footer">
					<div className="container certifications-link align-text-bottom">
						<div className="row gx-3">
							<button
								className="btn col-12 description_visibility"
								onClick={handleChange}
							>
								{description_visibility_text}
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default CertificationsFooter;
