import { NavLink as Link } from "react-router-dom";
import styled from "styled-components";

export const Nav = styled.nav`
	background-color: var(--website-background);
	height: 60px;
	display: flex;
	box-shadow: 0px 10px 15px (--website-background);
`;

export const NavLink = styled(Link)`
	color: var(--secondary-text);
	display: flex;
	align-items: center;
	text-decoration: none;
	padding: 0 1rem;
	cursor: pointer;
	&.active {
		color: var(--pimary-color);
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
		background: var(--pimary-color);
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
