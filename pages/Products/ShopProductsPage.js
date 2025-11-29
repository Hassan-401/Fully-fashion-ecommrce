import React from "react";
import CategoryHeader from "../../components/Category/CategoryHeader";
import SearchCountResults from "../../components/Util/SearchCountResults";
import { Col, Container, Row } from "react-bootstrap";
import SideFilter from "../../components/Util/SideFilter";
import CardProductsContainer from "../../components/Products/CardProductsContainer";
import Pagination from "../../components/Util/Pagination";
import ViewSearchProductsHook from "../../Hook/products/view-search-product-hook";

const ShopProductsPage = () => {
	const [items, pagination, onPress, getProduct, results] = ViewSearchProductsHook();
	if (pagination) {
		var pageCount = pagination;
	} else {
		pageCount = 0;
	}
	return (
		<div style={{ minHeight: "670px" }}>
			<CategoryHeader />
			<Container>
				<SearchCountResults onclick={getProduct} title={`${results} Results`} />
				<Row className="d-flex flex-row">
					<Col sm="2" xs="2" md="1" className="d-flex">
						<SideFilter />
					</Col>
					<Col sm="10" xs="10" md="11">
						<CardProductsContainer
							products={items}
							title=""
							btntitle=""
						/>
					</Col>
				</Row>
				<Pagination pageCount={pageCount} onPress={onPress} />
			</Container>
		</div>
	);
};

export default ShopProductsPage;
