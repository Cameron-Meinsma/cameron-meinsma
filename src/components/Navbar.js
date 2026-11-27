import React from "react";
import { Nav, NavLink, NavMenu } from "./NavbarElements";

const Navbar = () => {
	return (
		<div className="Navbar fixed-top">
			<Nav className="justify-content-end">
				<NavMenu>
					<NavLink to="./">Home</NavLink>
					<NavLink to="/about">About</NavLink>
					<NavLink to="/academics">Academics</NavLink>
					<NavLink to="/projects">Projects</NavLink>
					<NavLink to="/contact">Contact</NavLink>
				</NavMenu>
			</Nav>
		</div>
	);
};

export default Navbar;
