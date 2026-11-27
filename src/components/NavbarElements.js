import { FaBars } from "react-icons/fa";
import { NavLink as Link } from "react-router-dom";
import styled from "styled-components";

export const Nav = styled.nav`
	background: #363636;
	height: 60px;
	display: flex;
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
`;

export const NavMenu = styled.div`
	display: flex;
`;
