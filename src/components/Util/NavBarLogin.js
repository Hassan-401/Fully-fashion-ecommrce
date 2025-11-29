import React from "react";
import { Navbar, Container, FormControl, Nav } from "react-bootstrap";
import logo from "../../images/logo.png";
import login from "../../images/login.png";
import cart from "../../images/cart.png";
import NavbarSearchHook from "../../Hook/search/navbar-search-hook";
const NavBarLogin = () => {
	const [searchWord, onChangeSearch] = NavbarSearchHook();
	let word = "";
	if (localStorage.getItem("searchWord") != null) {
		word = localStorage.getItem("searchWord");
	}
	return (
		<div>
			<Navbar className="sticky-top" bg="dark" variant="dark" expand="sm">
				<Container>
					<Navbar.Brand>
						<a href="/">
							<img src={logo} className="logo" />
						</a>
					</Navbar.Brand>
					<Navbar.Toggle aria-controls="basic-navbar-nav" />
					<Navbar.Collapse id="basic-navbar-nav">
						<FormControl
							value={word}
							onChange={onChangeSearch}
							type="search"
							placeholder="Search..."
							className="me-2 w-100 text-center"
							aria-label="Search"
						/>
						<Nav className="me-auto">
							<Nav.Link
								href="/login"
								className="nav-text d-flex mt-3 justify-content-center"
							>
								<img src={login} className="login-img" alt="sfvs" />
								<p style={{ color: "white" }}>LogIn</p>
							</Nav.Link>
							<Nav.Link
								href="/cart"
								className="nav-text d-flex mt-3 justify-content-center"
								style={{ color: "white" }}
							>
								<img src={cart} className="login-img" alt="sfvs" />
								<p style={{ color: "white" }}>Cart</p>
							</Nav.Link>
						</Nav>
					</Navbar.Collapse>
				</Container>
			</Navbar>
		</div>
	);
};

export default NavBarLogin;
