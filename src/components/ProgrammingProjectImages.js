import React from "react";

const ProgrammingProjectImages = ({ image }) => {
	return (
		<div className="ProgrammingProjectImages">
			<img className="card-img-top" src={image} alt="React Weather App" />
		</div>
	);
};

export default ProgrammingProjectImages;
