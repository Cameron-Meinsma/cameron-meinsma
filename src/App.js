import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import NavigationBar from "./components/NavigationBar";
import Footer from "./components/Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages";
import About from "./pages/about";
import Academics from "./pages/academics";
import Projects from "./pages/projects";
import Contact from "./pages/contact";

import "./App.css";

function App() {
	return (
		<div className="App">
			<Router>
				<NavigationBar />
				<Routes>
					<Route exact path="/" element={<Home />} />
					<Route exact path="/about" element={<About />} />
					<Route exact path="/academics" element={<Academics />} />
					<Route exact path="/projects" element={<Projects />} />
					<Route exact path="/contact" element={<Contact />} />
				</Routes>
				<Footer />
			</Router>
		</div>
	);
}

export default App;
