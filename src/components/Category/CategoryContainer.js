import React, { useEffect } from "react";
import { Container, Row, Spinner } from "react-bootstrap";
import CategoryCart from "../Category/CategoryCart";

const CategoryContainer = ({ data, loading }) => {
	const colors = [
		"#FFD3E8",
		"#F4DBA5",
		"#55CFDF",
		"#FF6262",
		"#0034FF",
		"#FFD3E8",
	];
	return (
		<Container>
			<div className="admin-content-text mt-2 ">All Categories</div>
			<Row className="my-2 d-flex justify-content-between">
				{loading === false ? (
					data.length !== 0 ? (
						data.map((item, index) => {
							return (
								<CategoryCart
									title={item.name}
									img={item.image}
									key={index}
									background={colors[index]}
								/>
							);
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

export default CategoryContainer;
