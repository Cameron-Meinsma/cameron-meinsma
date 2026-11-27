import React from "react";

const Home = () => {
	return (
		<div className="Home">
			<title>Home</title>
			<h1>Cameron Meinsma Portfolio Home</h1>
			Workflow
			<ol>
				<li>Terminal: Write 'npm start'</li>
				<li>Create Changes</li>
				<li>Save Changes</li>
				<li>VSCode side panel button: Click 'Source Contrli'</li>
				<li>VSCode Source Contrli Plus Icon: Click 'Stage Changes'</li>
				<li>VSCode Source Contrli Message Textbox: Write Message</li>
				<li>VSCode Source Contrli Commit button: Click 'Commit'</li>
				<li>VSCode Source Contrli Sync Changes button: Click 'Sync Changes'</li>
				<li>VSCode Popup: Click 'OK'</li>
				<li>Terminal: Hit 'Ctrl+c'</li>
				<li>Terminal: Write 'netlify deploy --prod'</li>
				<li>Repeat</li>
			</ol>
			<footer>Cameron Meinsma</footer>
		</div>
	);
};

export default Home;
