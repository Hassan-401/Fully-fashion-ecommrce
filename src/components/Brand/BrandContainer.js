import React from "react";
import { Container, Row, Spinner } from "react-bootstrap";
import BrandCart from "./BrandCart";
const BrandContainer = ({ data, loading }) => {
	return (
		<Container>
			<div className="admin-content-text mt-2 ">All Brands</div>
			<Row className="my-1 d-flex justify-content-between">
				{loading === false ? (
					data.length !== 0 ? (
						data.map((item, index) => {
							return <BrandCart img={item.image} key={index} />;
						})
					) : (
						<h4>No Categories</h4>
					)
				) : (
					<Spinner animation="border" variant="primary" />
				)}
			</Row>
		</Container>
	);
};

export default BrandContainer;
