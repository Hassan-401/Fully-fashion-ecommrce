import React from "react";
import { Container, Row, Spinner } from "react-bootstrap";
import SubTitle from "../Util/SubTitle";
import CategoryCart from "../Category/CategoryCart";

import HomeCategoryHook from "../../Hook/category/home-category-hook";
const HomeCategory = () => {
	const [category, loading, colors] = HomeCategoryHook();
	return (
		<Container>
			<SubTitle title="Categories" btntitle="More" pathtext="/allcategory" />
			<Row className="my-2 d-flex justify-content-between">
				{loading === false ? (
					category.data.length !== 0 ? (
						category.data.slice(0, 5).map((item, index) => {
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

export default HomeCategory;
