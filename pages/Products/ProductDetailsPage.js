import React, { useEffect } from "react";
import CategoryHeader from "../../components/Category/CategoryHeader";
import { Container } from "react-bootstrap";
import ProductDetails from "../../components/Products/ProductDetails";
import RateContainer from "../../components/Rate/RateContainer";
import CardProductsContainer from "../../components/Products/CardProductsContainer";
import ViewProductsDetailsHook from "../../Hook/products/view-products-details-hook";
import { useParams } from "react-router-dom";
const ProductDetailsPage = () => {
	const { id } = useParams();
	const [item, images, cat, brand, prod] = ViewProductsDetailsHook(id);
	if (prod) {
		var items = prod.slice(0, 4);
	}

	return (
		<div style={{ minHeight: "670px" }}>
			<CategoryHeader />
			<Container>
				<ProductDetails />
				<RateContainer />
				<CardProductsContainer
					products={items}
					title="Products may like you"
				/>
			</Container>
		</div>
	);
};

export default ProductDetailsPage;
