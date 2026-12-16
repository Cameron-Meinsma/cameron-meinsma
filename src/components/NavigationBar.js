import React from "react";
import { Container, Navbar, Nav, NavLink } from "react-bootstrap";
import { Link } from "react-router-dom";

/* images */
import cm_husky_logo from "../pages/images/my_icons/cm_husky_logo.png";

/* CSS */
import "./css_components/NavigationBar.css";

const NavigationBar = () => {
	return (
		<Navbar expand="lg" className="bg-body-tertiary sticky-top navbar">
			<Container className="navbar-container">
				<Navbar.Brand className="brand" href="./">
					<img
						src={cm_husky_logo}
						alt="Cameron Meinsma's Husky Logo"
						width={40}
					/>
				</Navbar.Brand>
				<Navbar.Toggle aria-controls="basic-navbar-nav" />
				<Navbar.Collapse id="basic-navbar-nav">
					<Nav className="mr-auto" defaultActiveKey={1}>
						<NavLink className="links" eventKey={1} as={Link} to="./">
							Home
						</NavLink>
						<NavLink className="links" eventKey={2} as={Link} to="/about">
							About
						</NavLink>
						<NavLink className="links" eventKey={3} as={Link} to="/academics">
							Academics
						</NavLink>
						<NavLink className="links" eventKey={4} as={Link} to="/projects">
							Projects
						</NavLink>
						<NavLink className="links" eventKey={5} as={Link} to="/contact">
							Contact
						</NavLink>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default NavigationBar;
