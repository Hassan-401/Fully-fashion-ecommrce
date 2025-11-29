import React from "react";
import ProductCard from "./ProductCard";
import { Container, Row } from "react-bootstrap";
import SubTitle from "../Util/SubTitle";

const CardProductsContainer = ({ title, btntitle, pathtext, products }) => {
	return (
		<Container>
			{products ? (
				<SubTitle title={title} btntitle={btntitle} pathtext={pathtext} />
			) : null}
			<Row className="my-2 d-flex justify-content-between">
				{products
					? products.map((item, index) => {
							return <ProductCard key={index} item={item} />;
					  })
					: null}
			</Row>
		</Container>
	);
};

export default CardProductsContainer;
