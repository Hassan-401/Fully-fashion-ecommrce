import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
const LogInPage = () => {
	return (
		<Container style={{ minHeight: "670px" }}>
			<Row className="py-5 d-flex justify-content-center ">
				<Col sm="12" className="d-flex flex-column ">
					<label className="mx-auto title-login">Login</label>
					<input
						placeholder="email..."
						type="text"
						className="user-input my-3 text-center mx-auto"
					/>
					<input
						placeholder="Password..."
						type="password"
						className="user-input text-center mx-auto"
					/>
					<button className="btn-login mx-auto mt-4">Login</button>
					<label className="mx-auto my-4">
						You don't have an account ?
						<Link to="/register" style={{ textDecoration: "none" }}>
							<span
								style={{ cursor: "pointer" }}
								className="text-danger"
							>
								Click here
							</span>
						</Link>
					</label>
				</Col>

				<label className="mx-auto my-4">
					<Link to="/admin/allproducts" style={{ textDecoration: "none" }}>
						<span style={{ cursor: "pointer" }} className="text-danger">
							Login admin
						</span>
					</Link>

					<Link to="/user/allorders" style={{ textDecoration: "none" }}>
						<span
							style={{ cursor: "pointer" }}
							className="text-danger mx-3"
						>
							Login user
						</span>
					</Link>
				</label>
			</Row>
		</Container>
	);
};

export default LogInPage;
