import { NavLink as Link } from "react-router-dom";
import styled from "styled-components";

export const Nav = styled.nav`
	background-color: #141414;
	height: 60px;
	display: flex;
	box-shadow: 0px 10px 15px #141414;
`;

export const NavLink = styled(Link)`
	color: #a1a1a1;
	display: flex;
	align-items: center;
	text-decoration: none;
	padding: 0 1rem;
	cursor: pointer;
	&.active {
		color: #8d62dd;
	}

	position: relative;
	text-decoration: none;

	&:after {
		position: absolute;
		content: "";
		width: 100%;
		height: 4px;
		top: 100%;
		left: 0;
		background: #8d62dd;
		transition: transform 0.3s;
		transform: scaleX(0);
		transform-origin: right;
	}

	&:hover::after {
		transform: scaleX(1);
		transform-origin: left;
	}
`;

export const NavMenu = styled.div`
	display: flex;
	margin-right: 100px;
`;
